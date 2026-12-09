from rest_framework import serializers
from .models import Product
class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ["id","name","slug","subtitle","description","category","price","image_url","skin_types","ingredients","usage","stock"]
