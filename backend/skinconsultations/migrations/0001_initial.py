from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True
    dependencies = [migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [migrations.CreateModel(name="SkinConsultation", fields=[("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")), ("full_name", models.CharField(max_length=150, verbose_name="نام و نام خانوادگی")), ("phone", models.CharField(max_length=20, verbose_name="شماره تماس")), ("skin_type", models.CharField(choices=[("normal", "معمولی"), ("dry", "خشک"), ("combination", "مختلط"), ("sensitive", "حساس")], max_length=20, verbose_name="نوع پوست")), ("reacts_to_products", models.BooleanField(default=False, verbose_name="واکنش به محصولات جدید")), ("concerns", models.TextField(blank=True, verbose_name="توضیحات و نیازهای پوستی")), ("created_at", models.DateTimeField(auto_now_add=True, verbose_name="زمان ثبت")), ("contacted", models.BooleanField(default=False, verbose_name="تماس انجام شد")), ("admin_notes", models.TextField(blank=True, verbose_name="یادداشت مدیریت")), ("user", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="skin_consultations", to=settings.AUTH_USER_MODEL, verbose_name="حساب کاربری"))], options={"verbose_name": "درخواست راهنمای روتین", "verbose_name_plural": "درخواست‌های راهنمای روتین", "ordering": ["-created_at"]})]
