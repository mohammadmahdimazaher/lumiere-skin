from django.contrib import admin
from .models import Product
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name","category","price","stock","is_active","updated_at")
    list_filter = ("is_active","category")
    search_fields = ("name","subtitle","description")
    readonly_fields = ("created_at","updated_at")
