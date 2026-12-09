from django.contrib import admin
from django.db import transaction
from django.db.models import F
from catalog.models import Product\nfrom .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("product", "product_name", "unit_price", "quantity", "line_total")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("order_number", "full_name", "phone", "total", "status", "payment_status", "created_at")
    list_filter = ("status", "payment_status", "created_at")
    search_fields = ("order_number", "full_name", "phone", "user__email")
    readonly_fields = ("order_number", "user", "subtotal", "shipping_cost", "total", "created_at", "updated_at")
    inlines = [OrderItemInline]

    def save_model(self, request, obj, form, change):
        with transaction.atomic():
            previous_status = None
            if change:
                previous_status = Order.objects.select_for_update().get(pk=obj.pk).status
            super().save_model(request, obj, form, change)
            if change and previous_status != Order.Status.CANCELLED and obj.status == Order.Status.CANCELLED:
                for item in obj.items.all():
                    Product.objects.filter(pk=item.product_id).update(
                        stock=F("stock") + item.quantity
                    )
