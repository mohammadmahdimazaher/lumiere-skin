from rest_framework import serializers
from .models import SkinConsultation


class SkinConsultationSerializer(serializers.ModelSerializer):
    class Meta:
        model = SkinConsultation
        fields = ["full_name", "phone", "skin_type", "reacts_to_products", "concerns"]
