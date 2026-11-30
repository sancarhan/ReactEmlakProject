from django.core.cache import cache
from rest_framework.test import APITestCase

from .models import User
from .testutils import PASSWORD, make_user


class AuthTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_register_user_and_agent(self):
        r = self.client.post("/api/auth/register/", {"name": "Ali", "email": "Ali@Test.com", "password": PASSWORD, "role": "agent"})
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.data["user"]["role"], "agent")
        self.assertEqual(r.data["user"]["email"], "ali@test.com")
        self.assertIn("access", r.data)
        self.assertNotEqual(User.objects.get(email="ali@test.com").password, PASSWORD)  # hashlenmiş

    def test_register_cannot_be_admin(self):
        r = self.client.post("/api/auth/register/", {"name": "X", "email": "x@t.com", "password": PASSWORD, "role": "admin"})
        self.assertEqual(r.status_code, 400)

    def test_register_duplicate_and_weak_password(self):
        make_user("a@t.com")
        self.assertEqual(self.client.post("/api/auth/register/", {"name": "A", "email": "a@t.com", "password": PASSWORD}).status_code, 400)
        self.assertEqual(self.client.post("/api/auth/register/", {"name": "B", "email": "b@t.com", "password": "123"}).status_code, 400)

    def test_login(self):
        make_user("a@t.com", "agent")
        r = self.client.post("/api/auth/login/", {"email": "A@t.com", "password": PASSWORD})
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.data["user"]["role"], "agent")
        self.assertIn("refresh", r.data)
        self.assertEqual(self.client.post("/api/auth/login/", {"email": "a@t.com", "password": "yanlis"}).status_code, 401)

    def test_me(self):
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)
        u = make_user("a@t.com")
        self.client.force_authenticate(u)
        r = self.client.patch("/api/auth/me/", {"name": "Yeni", "role": "admin"})
        self.assertEqual(r.status_code, 200)
        u.refresh_from_db()
        self.assertEqual((u.name, u.role), ("Yeni", "user"))  # rol değiştirilemez

    def test_agents_public_without_email(self):
        make_user("ag@t.com", "agent")
        make_user("u@t.com")
        r = self.client.get("/api/agents/")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(len(r.data), 1)
        self.assertNotIn("email", r.data[0])


class AdminTests(APITestCase):
    def setUp(self):
        cache.clear()
        self.admin = make_user("admin@t.com", "admin")
        self.user = make_user("u@t.com")

    def test_forbidden_for_non_admin(self):
        self.assertEqual(self.client.get("/api/admin/users/").status_code, 401)
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.get("/api/admin/users/").status_code, 403)
        self.assertEqual(self.client.get("/api/admin/stats/").status_code, 403)

    def test_admin_changes_role(self):
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.client.get("/api/admin/stats/").data["users"], 2)
        r = self.client.patch(f"/api/admin/users/{self.user.id}/", {"role": "agent"})
        self.assertEqual(r.status_code, 200)
        self.user.refresh_from_db()
        self.assertEqual(self.user.role, "agent")

    def test_admin_cannot_change_own_role_or_promote_to_admin(self):
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.client.patch(f"/api/admin/users/{self.admin.id}/", {"role": "user"}).status_code, 400)
        self.assertEqual(self.client.patch(f"/api/admin/users/{self.user.id}/", {"role": "admin"}).status_code, 400)
