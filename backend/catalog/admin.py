from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "price", "stock", "is_active", "updated_at")
    list_filter = ("is_active", "category", "created_at")
    search_fields = ("name", "subtitle", "description", "slug")
    list_editable = ("price", "stock", "is_active")
    list_per_page = 25
    ordering = ("-updated_at",)
    readonly_fields = ("created_at", "updated_at")
    fieldsets = (
        ("اطلاعات محصول", {
            "fields": ("name", "slug", "subtitle", "description", "category", "image_url"),
        }),
        ("قیمت و موجودی", {
            "fields": ("price", "stock", "is_active"),
        }),
        ("اطلاعات تکمیلی", {
            "fields": ("skin_types", "ingredients", "usage"),
        }),
        ("زمان‌بندی", {
            "fields": ("created_at", "updated_at"),
        }),
    )
