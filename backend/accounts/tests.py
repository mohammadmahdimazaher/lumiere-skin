from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase


class RegistrationTests(APITestCase):
    def test_register_creates_user_and_returns_token(self):
        response = self.client.post("/api/v1/auth/register/", {
            "full_name": "کاربر آزمایشی", "email": "new@example.com",
            "password": "SafePass!2026", "password_confirm": "SafePass!2026",
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["token"])
        self.assertTrue(get_user_model().objects.filter(email="new@example.com").exists())

    def test_registration_rejects_duplicate_email_case_insensitively(self):
        get_user_model().objects.create_user(username="existing@example.com", email="existing@example.com", password="SafePass!2026")
        response = self.client.post("/api/v1/auth/register/", {
            "full_name": "کاربر تکراری", "email": "EXISTING@example.com",
            "password": "SafePass!2026", "password_confirm": "SafePass!2026",
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_registration_rejects_mismatched_passwords(self):
        response = self.client.post("/api/v1/auth/register/", {
            "full_name": "کاربر آزمایشی", "email": "new@example.com",
            "password": "SafePass!2026", "password_confirm": "DifferentPass!2026",
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class AuthenticationTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username="member@example.com", email="member@example.com",
            first_name="عضو آزمایشی", password="SafePass!2026",
        )

    def test_login_returns_token(self):
        response = self.client.post("/api/v1/auth/login/", {
            "email": "member@example.com", "password": "SafePass!2026"
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data["token"])

    def test_login_rejects_invalid_password(self):
        response = self.client.post("/api/v1/auth/login/", {
            "email": "member@example.com", "password": "wrong-password"
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_profile_requires_authentication(self):
        response = self.client.get("/api/v1/auth/me/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_profile_returns_current_user(self):
        from rest_framework.authtoken.models import Token
        token = Token.objects.create(user=self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
        response = self.client.get("/api/v1/auth/me/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["email"], "member@example.com")

    def test_profile_can_be_updated(self):
        from rest_framework.authtoken.models import Token
        token = Token.objects.create(user=self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
        response = self.client.patch("/api/v1/auth/me/", {"full_name": "نام تازه"}, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["full_name"], "نام تازه")

    def test_logout_revokes_token(self):
        from rest_framework.authtoken.models import Token
        token = Token.objects.create(user=self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
        response = self.client.post("/api/v1/auth/logout/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Token.objects.filter(user=self.user).exists())
