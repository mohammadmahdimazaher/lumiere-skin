from django.core.management.base import BaseCommand
from catalog.models import Product


PRODUCTS = [
    {
        "slug": "vitamin-c-glow-serum",
        "name": "سرم روشن‌کننده ویتامین C",
        "subtitle": "درخشان‌کننده و یکنواخت‌کننده پوست",
        "description": "یک سرم نمایشی برای روتین مراقبت روزانه؛ اطلاعات محصول صرفاً نمونه‌کار است.",
        "category": "سرم",
        "price": 1280000,
        "image_url": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
        "skin_types": ["normal", "combination"],
        "ingredients": "Vitamin C (illustrative)",
        "usage": "طبق دستورالعمل محصول استفاده شود.",
        "stock": 25,
        "is_active": True,
    },
    {
        "slug": "deep-hydration-cream",
        "name": "کرم آبرسان عمیق",
        "subtitle": "رطوبت‌رسانی ماندگار با بافت سبک",
        "description": "کرم مرطوب‌کننده نمایشی برای معرفی امکانات فروشگاه.",
        "category": "مرطوب‌کننده",
        "price": 960000,
        "image_url": "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900&q=85",
        "skin_types": ["dry", "normal"],
        "ingredients": "Hyaluronic acid (illustrative)",
        "usage": "صبح و شب روی پوست تمیز استفاده شود.",
        "stock": 30,
        "is_active": True,
    },
    {
        "slug": "gentle-cleansing-gel",
        "name": "ژل شوینده ملایم",
        "subtitle": "پاکسازی روزانه بدون ایجاد خشکی",
        "description": "شوینده نمونه برای نمایش کاتالوگ و سفارش آزمایشی.",
        "category": "پاک‌کننده",
        "price": 720000,
        "image_url": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=85",
        "skin_types": ["normal", "sensitive"],
        "ingredients": "Gentle cleansing base (illustrative)",
        "usage": "مقدار کمی را با آب روی پوست ماساژ دهید.",
        "stock": 40,
        "is_active": True,
    },
    {
        "slug": "overnight-repair-cream",
        "name": "کرم بازسازی شب",
        "subtitle": "تغذیه و مراقبت در طول شب",
        "description": "محصول نمونه برای تجربه مسیر خرید و مدیریت موجودی.",
        "category": "مراقبت شب",
        "price": 1450000,
        "image_url": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900&q=85",
        "skin_types": ["dry", "normal"],
        "ingredients": "Nourishing botanical blend (illustrative)",
        "usage": "شب‌ها طبق دستورالعمل محصول استفاده شود.",
        "stock": 18,
        "is_active": True,
    },
]


class Command(BaseCommand):
    help = "Create or update the fictional LUMIÈRE SKIN demo catalog."

    def handle(self, *args, **options):
        for item in PRODUCTS:
            slug = item["slug"]
            defaults = {key: value for key, value in item.items() if key != "slug"}
            product, created = Product.objects.update_or_create(slug=slug, defaults=defaults)
            self.stdout.write(f"{'Created' if created else 'Updated'}: {product.name}")
