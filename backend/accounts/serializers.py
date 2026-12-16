from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers
from .models import UserProfile

User = get_user_model()


class RegisterSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    phone = serializers.CharField(max_length=20)
    password = serializers.CharField(write_only=True, min_length=8, trim_whitespace=False)
    password_confirm = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate_email(self, value):
        value = value.strip().lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("با این ایمیل قبلاً حساب ساخته شده است.")
        return value

    def validate(self, attrs):
        if attrs["password"] != attrs["password_confirm"]:
            raise serializers.ValidationError({"password_confirm": "تکرار رمز عبور مطابقت ندارد."})
        try:
            validate_password(attrs["password"])
        except DjangoValidationError as exc:
            raise serializers.ValidationError({"password": exc.messages})
        return attrs

    def create(self, validated_data):
        full_name = validated_data.pop("full_name").strip()
        validated_data.pop("password_confirm")
        email = validated_data["email"]
        user = User(username=email, email=email, first_name=full_name)
        user.set_password(validated_data["password"])
        user.save()
        UserProfile.objects.create(user=user, phone=validated_data["phone"].strip())
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate(self, attrs):
        email = attrs["email"].strip().lower()
        user = authenticate(request=self.context.get("request"), username=email, password=attrs["password"])
        if not user:
            raise serializers.ValidationError("ایمیل یا رمز عبور صحیح نیست.")
        if not user.is_active:
            raise serializers.ValidationError("این حساب کاربری غیرفعال است.")
        attrs["user"] = user
        return attrs


class ProfileSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source="first_name", max_length=150)
    phone = serializers.CharField(max_length=20, required=False, write_only=True)

    class Meta:
        model = User
        fields = ["id", "full_name", "email", "phone"]
        read_only_fields = ["id", "email"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        try:
            data["phone"] = instance.profile.phone
        except UserProfile.DoesNotExist:
            data["phone"] = ""
        return data

    def update(self, instance, validated_data):
        phone = validated_data.pop("phone", None)
        instance = super().update(instance, validated_data)
        if phone is not None:
            UserProfile.objects.update_or_create(user=instance, defaults={"phone": phone.strip()})
        return instance
