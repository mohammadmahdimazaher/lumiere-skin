from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase
from catalog.models import Product
from .models import Order


class OrderApiTests(APITestCase):
    def setUp(self):
        self.user = get_user_model().objects.create_user(
            username="buyer@example.com", email="buyer@example.com", password="SafePass!2026"
        )
        token = Token.objects.create(user=self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
        self.product = Product.objects.create(name="سرم آزمایشی", price=500000, stock=5, is_active=True)

    def payload(self, quantity=2):
        return {
            "full_name": "خریدار آزمایشی", "phone": "09120000000",
            "province": "تهران", "city": "تهران", "address": "خیابان نمونه، پلاک ۱",
            "postal_code": "1234567890",
            "items": [{"product_id": self.product.id, "quantity": quantity}],
        }

    def test_create_order_reserves_stock_and_keeps_payment_pending(self):
        response = self.client.post("/api/v1/orders/", self.payload(), format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["payment_status"], Order.PaymentStatus.PENDING)
        self.assertEqual(response.data["subtotal"], 1000000)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 3)

    def test_free_shipping_applies_at_threshold(self):
        self.product.price = 1_000_000
        self.product.save(update_fields=["price"])
        response = self.client.post("/api/v1/orders/", self.payload(quantity=2), format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["shipping_cost"], 0)
        self.assertEqual(response.data["total"], 2_000_000)

    def test_order_rejects_quantity_above_stock(self):
        response = self.client.post("/api/v1/orders/", self.payload(quantity=6), format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 5)

    def test_customer_can_cancel_pending_order_and_restore_stock(self):
        created = self.client.post("/api/v1/orders/", self.payload(), format="json")
        order_id = created.data["id"]
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 3)
        response = self.client.post(f"/api/v1/orders/{order_id}/cancel/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], Order.Status.CANCELLED)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 5)
        second_cancel = self.client.post(f"/api/v1/orders/{order_id}/cancel/")
        self.assertEqual(second_cancel.status_code, status.HTTP_400_BAD_REQUEST)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 5)

    def test_customer_only_sees_own_orders(self):
        other = get_user_model().objects.create_user(
            username="other@example.com", email="other@example.com", password="SafePass!2026"
        )
        other_token = Token.objects.create(user=other)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {other_token.key}")
        self.client.post("/api/v1/orders/", self.payload(), format="json")
        own_token = Token.objects.get(user=self.user)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {own_token.key}")
        response = self.client.get("/api/v1/orders/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)
