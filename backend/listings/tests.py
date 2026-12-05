from django.core.cache import cache
from rest_framework.test import APITestCase

from accounts.testutils import make_user

from .models import Listing

PAYLOAD = {"title": "Test Daire", "city": "Manisa", "district": "Yunusemre", "cat": "Konut", "type": "Daire",
           "mode": "Satılık", "price": 3000000, "m2": 100, "beds": 3, "baths": 1, "features": ["Balkon"]}


def make_listing(agent, **kw):
    d = {**PAYLOAD, **kw}
    d.pop("features", None)
    return Listing.objects.create(agent=agent, **d)


class ListingTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.agent = make_user("ag@t.com", "agent")
        self.other = make_user("ag2@t.com", "agent")
        self.admin = make_user("admin@t.com", "admin")
        self.user = make_user("u@t.com")

    def test_public_list_filters_and_search(self):
        make_listing(self.agent, title="Ucuz", price=1000000)
        make_listing(self.agent, title="Pahalı Villa", price=9000000, cat="Konut", type="Villa", city="İzmir")
        make_listing(self.agent, title="Kiralık Dükkan", mode="Kiralık", cat="İşyeri", type="Dükkan", price=50000)
        r = self.client.get("/api/listings/")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.data["count"], 3)
        self.assertEqual(self.client.get("/api/listings/?mode=Kiralık").data["count"], 1)
        self.assertEqual(self.client.get("/api/listings/?max_price=2000000").data["count"], 2)
        self.assertEqual(self.client.get("/api/listings/?search=villa").data["count"], 1)
        self.assertEqual(self.client.get("/api/listings/?ordering=price").data["results"][0]["title"], "Kiralık Dükkan")

    def test_inactive_hidden_from_public(self):
        make_listing(self.agent, is_active=False)
        self.assertEqual(self.client.get("/api/listings/").data["count"], 0)
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.get("/api/listings/").data["count"], 1)

    def test_create_permissions(self):
        self.assertEqual(self.client.post("/api/listings/", PAYLOAD, format="json").status_code, 401)
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.post("/api/listings/", PAYLOAD, format="json").status_code, 403)
        self.client.force_authenticate(self.agent)
        r = self.client.post("/api/listings/", PAYLOAD, format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.data["agent"]["id"], self.agent.id)

    def test_agent_cannot_spoof_owner(self):
        self.client.force_authenticate(self.agent)
        r = self.client.post("/api/listings/", {**PAYLOAD, "agent_id": self.other.id}, format="json")
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.data["agent"]["id"], self.agent.id)

    def test_type_must_match_category(self):
        self.client.force_authenticate(self.agent)
        r = self.client.post("/api/listings/", {**PAYLOAD, "cat": "Arsa", "type": "Daire"}, format="json")
        self.assertEqual(r.status_code, 400)

    def test_invalid_price(self):
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.post("/api/listings/", {**PAYLOAD, "price": 0}, format="json").status_code, 400)

    def test_update_delete_ownership(self):
        l = make_listing(self.agent)
        self.client.force_authenticate(self.other)
        self.assertEqual(self.client.patch(f"/api/listings/{l.id}/", {"price": 1}, format="json").status_code, 403)
        self.assertEqual(self.client.delete(f"/api/listings/{l.id}/").status_code, 403)
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.patch(f"/api/listings/{l.id}/", {"price": 2500000}, format="json").status_code, 200)
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.client.delete(f"/api/listings/{l.id}/").status_code, 204)

    def test_mine_filter(self):
        make_listing(self.agent)
        make_listing(self.other)
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.get("/api/listings/?mine=1").data["count"], 1)

    def test_favorites(self):
        l = make_listing(self.agent)
        self.assertEqual(self.client.post(f"/api/listings/{l.id}/favorite/").status_code, 401)
        self.client.force_authenticate(self.user)
        self.assertTrue(self.client.post(f"/api/listings/{l.id}/favorite/").data["is_favorite"])
        self.assertTrue(self.client.get(f"/api/listings/{l.id}/").data["is_favorite"])
        self.assertEqual(len(self.client.get("/api/favorites/").data), 1)
        self.assertFalse(self.client.post(f"/api/listings/{l.id}/favorite/").data["is_favorite"])
        self.assertEqual(len(self.client.get("/api/favorites/").data), 0)


import os
import tempfile
from io import BytesIO

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import override_settings
from PIL import Image


def png(name="a.png"):
    buf = BytesIO()
    Image.new("RGB", (12, 12), (200, 60, 60)).save(buf, "PNG")
    return SimpleUploadedFile(name, buf.getvalue(), content_type="image/png")


@override_settings(MEDIA_ROOT=tempfile.mkdtemp())
class ImageTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.agent = make_user("ag@t.com", "agent")
        self.other = make_user("ag2@t.com", "agent")
        self.admin = make_user("admin@t.com", "admin")
        self.listing = make_listing(self.agent)
        self.url = f"/api/listings/{self.listing.id}/images/"

    def test_owner_uploads_and_listing_shows_image(self):
        self.client.force_authenticate(self.agent)
        r = self.client.post(self.url, {"image": png()}, format="multipart")
        self.assertEqual(r.status_code, 201)
        self.assertTrue(r.data["url"].startswith("/media/listings/"))
        imgs = self.client.get(f"/api/listings/{self.listing.id}/").data["images"]
        self.assertEqual(len(imgs), 1)
        self.assertTrue(os.path.exists(self.listing.images.get().image.path))

    def test_permissions(self):
        self.assertEqual(self.client.post(self.url, {"image": png()}, format="multipart").status_code, 401)
        self.client.force_authenticate(self.other)
        self.assertEqual(self.client.post(self.url, {"image": png()}, format="multipart").status_code, 403)
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.client.post(self.url, {"image": png()}, format="multipart").status_code, 201)

    def test_rejects_non_image_and_oversize(self):
        self.client.force_authenticate(self.agent)
        fake = SimpleUploadedFile("x.png", b"bu bir gorsel degil", content_type="image/png")
        self.assertEqual(self.client.post(self.url, {"image": fake}, format="multipart").status_code, 400)
        with override_settings(MAX_IMAGE_BYTES=50):
            self.assertEqual(self.client.post(self.url, {"image": png()}, format="multipart").status_code, 400)

    def test_image_limit(self):
        self.client.force_authenticate(self.agent)
        with override_settings(MAX_IMAGES_PER_LISTING=2):
            for _ in range(2):
                self.assertEqual(self.client.post(self.url, {"image": png()}, format="multipart").status_code, 201)
            self.assertEqual(self.client.post(self.url, {"image": png()}, format="multipart").status_code, 400)

    def test_delete_image_and_file_cleanup(self):
        self.client.force_authenticate(self.agent)
        img_id = self.client.post(self.url, {"image": png()}, format="multipart").data["id"]
        path = self.listing.images.get().image.path
        self.client.force_authenticate(self.other)
        self.assertEqual(self.client.delete(f"{self.url}{img_id}/").status_code, 403)
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.delete(f"{self.url}999999/").status_code, 404)
        self.assertEqual(self.client.delete(f"{self.url}{img_id}/").status_code, 204)
        self.assertFalse(os.path.exists(path))

    def test_deleting_listing_removes_files(self):
        self.client.force_authenticate(self.agent)
        self.client.post(self.url, {"image": png()}, format="multipart")
        path = self.listing.images.get().image.path
        self.assertEqual(self.client.delete(f"/api/listings/{self.listing.id}/").status_code, 204)
        self.assertFalse(os.path.exists(path))
