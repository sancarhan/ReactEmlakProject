from rest_framework import serializers

from listings.models import Listing

from .models import Inquiry


class InquirySerializer(serializers.ModelSerializer):
    listing = serializers.PrimaryKeyRelatedField(queryset=Listing.objects.filter(is_active=True), required=False, allow_null=True)
    listing_title = serializers.CharField(source="listing.title", read_only=True, default=None)

    class Meta:
        model = Inquiry
        fields = ["id", "listing", "listing_title", "name", "phone", "email", "message", "is_read", "created_at"]
        read_only_fields = ["id", "is_read", "created_at"]

    def validate(self, attrs):
        if not attrs.get("listing") and not attrs.get("message", "").strip():
            raise serializers.ValidationError({"message": "Genel iletişim mesajı boş olamaz."})
        return attrs

    def create(self, validated_data):
        req = self.context["request"]
        listing = validated_data.get("listing")
        user = req.user if req.user.is_authenticated else None
        if user and not validated_data.get("email"):
            validated_data["email"] = user.email
        return Inquiry.objects.create(agent=listing.agent if listing else None, user=user, **validated_data)
