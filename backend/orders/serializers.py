from django.db import transaction
from rest_framework import serializers
from catalog.models import Product
from .models import Order, OrderItem

SHIPPING_FEE = 85000
FREE_SHIPPING_THRESHOLD = 2_000_000


class OrderItemInputSerializer(serializers.Serializer):
    product_id = serializers.IntegerField(min_value=1)
    quantity = serializers.IntegerField(min_value=1, max_value=20)


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["product_name", "unit_price", "quantity", "line_total"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_number", "full_name", "phone", "province", "city",
            "address", "postal_code", "notes", "subtotal", "shipping_cost",
            "total", "status", "payment_status", "items", "created_at",
        ]
        read_only_fields = fields


class CreateOrderSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=150)
    phone = serializers.CharField(max_length=20)
    province = serializers.CharField(max_length=100)
    city = serializers.CharField(max_length=100)
    address = serializers.CharField()
    postal_code = serializers.CharField(max_length=20)
    notes = serializers.CharField(required=False, allow_blank=True)
    items = OrderItemInputSerializer(many=True, allow_empty=False)

    def validate_items(self, items):
        ids = [item["product_id"] for item in items]
        if len(ids) != len(set(ids)):
            raise serializers.ValidationError("هر محصول را فقط یک بار در فهرست سفارش وارد کنید.")
        products = {p.id: p for p in Product.objects.filter(id__in=ids, is_active=True)}
        for item in items:
            product = products.get(item["product_id"])
            if not product:
                raise serializers.ValidationError("یکی از محصولات انتخاب‌شده در دسترس نیست.")
            if item["quantity"] > product.stock:
                raise serializers.ValidationError(f"موجودی «{product.name}» کافی نیست.")
        return items

    def create(self, validated_data):
        items_data = validated_data.pop("items")
        with transaction.atomic():
            products = {}
            for item in items_data:
                try:
                    product = Product.objects.select_for_update().get(
                        id=item["product_id"], is_active=True
                    )
                except Product.DoesNotExist:
                    raise serializers.ValidationError({"items": "یکی از محصولات دیگر در دسترس نیست."})
                if product.stock < item["quantity"]:
                    raise serializers.ValidationError({"items": f"موجودی «{product.name}» کافی نیست."})
                products[product.id] = product

            subtotal = sum(products[i["product_id"]].price * i["quantity"] for i in items_data)
            shipping = 0 if subtotal >= FREE_SHIPPING_THRESHOLD else SHIPPING_FEE
            order = Order.objects.create(
                user=self.context["request"].user,
                subtotal=subtotal,
                shipping_cost=shipping,
                total=subtotal + shipping,
                **validated_data,
            )
            for item in items_data:
                product = products[item["product_id"]]
                quantity = item["quantity"]
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    product_name=product.name,
                    unit_price=product.price,
                    quantity=quantity,
                    line_total=product.price * quantity,
                )
                product.stock -= quantity
                product.save(update_fields=["stock", "updated_at"])
        return order
