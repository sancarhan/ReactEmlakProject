from django.core.cache import cache
from rest_framework.test import APITestCase

from accounts.testutils import make_user
from listings.tests import make_listing

from .models import Inquiry


class InquiryTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.agent = make_user("ag@t.com", "agent")
        self.other = make_user("ag2@t.com", "agent")
        self.user = make_user("u@t.com")
        self.listing = make_listing(self.agent)

    def test_anonymous_can_create_for_listing(self):
        r = self.client.post("/api/inquiries/", {"listing": self.listing.id, "name": "Ziyaretçi", "phone": "555"})
        self.assertEqual(r.status_code, 201)
        self.assertEqual(Inquiry.objects.get().agent, self.agent)

    def test_general_contact_requires_message(self):
        self.assertEqual(self.client.post("/api/inquiries/", {"name": "A", "phone": "5"}).status_code, 400)
        self.assertEqual(self.client.post("/api/inquiries/", {"name": "A", "phone": "5", "message": "Merhaba"}).status_code, 201)

    def test_visibility_by_role(self):
        self.client.force_authenticate(self.user)
        self.client.post("/api/inquiries/", {"listing": self.listing.id, "name": "U", "phone": "5"})
        self.client.force_authenticate(None)
        self.assertEqual(self.client.get("/api/inquiries/").status_code, 401)
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.get("/api/inquiries/").data["count"], 1)
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.get("/api/inquiries/").data["count"], 1)
        self.client.force_authenticate(self.other)
        self.assertEqual(self.client.get("/api/inquiries/").data["count"], 0)

    def test_mark_read_only_for_agent(self):
        inq = Inquiry.objects.create(listing=self.listing, agent=self.agent, user=self.user, name="U", phone="5")
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.post(f"/api/inquiries/{inq.id}/read/").status_code, 403)
        self.client.force_authenticate(self.other)
        self.assertEqual(self.client.post(f"/api/inquiries/{inq.id}/read/").status_code, 404)
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.post(f"/api/inquiries/{inq.id}/read/").status_code, 200)
        inq.refresh_from_db()
        self.assertTrue(inq.is_read)

    def test_only_admin_can_delete(self):
        inq = Inquiry.objects.create(listing=self.listing, agent=self.agent, name="U", phone="5")
        self.client.force_authenticate(self.agent)
        self.assertEqual(self.client.delete(f"/api/inquiries/{inq.id}/").status_code, 403)
        self.client.force_authenticate(make_user("admin@t.com", "admin"))
        self.assertEqual(self.client.delete(f"/api/inquiries/{inq.id}/").status_code, 204)
