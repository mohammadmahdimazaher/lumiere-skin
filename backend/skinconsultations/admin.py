from django.contrib import admin
from .models import SkinConsultation


@admin.register(SkinConsultation)
class SkinConsultationAdmin(admin.ModelAdmin):
    list_display = ("full_name", "phone", "skin_type", "reacts_to_products", "contacted", "created_at")
    list_filter = ("skin_type", "reacts_to_products", "contacted", "created_at")
    search_fields = ("full_name", "phone", "concerns", "user__email")
    readonly_fields = ("created_at", "user")
    list_editable = ("contacted",)
    fieldsets = (("اطلاعات متقاضی", {"fields": ("full_name", "phone", "user")}), ("اطلاعات پوست", {"fields": ("skin_type", "reacts_to_products", "concerns")}), ("پیگیری", {"fields": ("contacted", "admin_notes", "created_at")}))
