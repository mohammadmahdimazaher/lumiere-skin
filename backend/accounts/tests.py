from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from rest_framework import status

class RegistrationTests(APITestCase):
    def test_register_creates_user_and_returns_token(self):
        response = self.client.post("/api/v1/auth/register/", {
            "full_name": "کاربر آزمایشی",
            "email": "new@example.com",
            "password": "SafePass!2026",
            "password_confirm": "SafePass!2026",
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["token"])
        self.assertTrue(get_user_model().objects.filter(email="new@example.com").exists())

    def test_registration_rejects_mismatched_passwords(self):
        response = self.client.post("/api/v1/auth/register/", {
            "full_name": "کاربر آزمایشی",
            "email": "new@example.com",
            "password": "SafePass!2026",
            "password_confirm": "DifferentPass!2026",
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
