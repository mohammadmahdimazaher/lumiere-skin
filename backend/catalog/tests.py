from django.test import TestCase
from rest_framework.test import APIClient
from .models import Product
class ProductApiTests(TestCase):
    def setUp(self):
        Product.objects.create(name="سرم آزمایشی", price=100000, stock=5, is_active=True)
    def test_active_products_are_public(self):
        response = APIClient().get("/api/v1/products/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["results"]), 1)
    def test_inactive_products_are_hidden(self):
        Product.objects.all().update(is_active=False)
        response = APIClient().get("/api/v1/products/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["results"]), 0)
