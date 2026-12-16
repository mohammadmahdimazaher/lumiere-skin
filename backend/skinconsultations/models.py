from django.conf import settings
from django.db import models


class SkinConsultation(models.Model):
    SKIN_TYPES = [("normal", "معمولی"), ("dry", "خشک"), ("combination", "مختلط"), ("sensitive", "حساس")]
    full_name = models.CharField("نام و نام خانوادگی", max_length=150)
    phone = models.CharField("شماره تماس", max_length=20)
    skin_type = models.CharField("نوع پوست", max_length=20, choices=SKIN_TYPES)
    reacts_to_products = models.BooleanField("واکنش به محصولات جدید", default=False)
    concerns = models.TextField("توضیحات و نیازهای پوستی", blank=True)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL, related_name="skin_consultations", verbose_name="حساب کاربری")
    created_at = models.DateTimeField("زمان ثبت", auto_now_add=True)
    contacted = models.BooleanField("تماس انجام شد", default=False)
    admin_notes = models.TextField("یادداشت مدیریت", blank=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "درخواست راهنمای روتین"
        verbose_name_plural = "درخواست‌های راهنمای روتین"

    def __str__(self):
        return f"{self.full_name} — {self.phone}"
