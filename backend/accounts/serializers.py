from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "name", "email", "role", "phone", "bio"]
        read_only_fields = ["id", "email", "role"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    # Admin rolü kayıtla verilemez
    role = serializers.ChoiceField(choices=["user", "agent"], default="user")

    class Meta:
        model = User
        fields = ["name", "email", "password", "role", "phone"]

    def validate_email(self, value):
        value = value.lower()
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Bu e-posta zaten kayıtlı.")
        return value

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["role"] = user.role
        token["name"] = user.name
        return token

    def validate(self, attrs):
        attrs[self.username_field] = str(attrs.get(self.username_field, "")).lower()
        data = super().validate(attrs)
        data["user"] = UserSerializer(self.user).data
        return data


class AgentSerializer(serializers.ModelSerializer):
    listing_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = User
        fields = ["id", "name", "phone", "bio", "listing_count"]


class AdminUserSerializer(serializers.ModelSerializer):
    role = serializers.ChoiceField(choices=["user", "agent"])

    class Meta:
        model = User
        fields = ["id", "name", "email", "role", "is_active", "date_joined"]
        read_only_fields = ["id", "name", "email", "date_joined"]

    def validate(self, attrs):
        me = self.context["request"].user
        if self.instance and (self.instance.pk == me.pk or self.instance.role == "admin"):
            raise serializers.ValidationError("Yönetici hesapları bu uçtan değiştirilemez.")
        return attrs
