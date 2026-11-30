from rest_framework import serializers

from accounts.models import User

from .models import TYPES_BY_CAT, Listing


class AgentMiniSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "name", "phone"]


class ListingSerializer(serializers.ModelSerializer):
    agent = AgentMiniSerializer(read_only=True)
    agent_id = serializers.IntegerField(write_only=True, required=False)
    is_favorite = serializers.SerializerMethodField()

    class Meta:
        model = Listing
        fields = ["id", "title", "description", "city", "district", "cat", "type", "mode", "price", "m2",
                  "beds", "baths", "hue", "features", "is_active", "created_at", "agent", "agent_id", "is_favorite"]
        read_only_fields = ["id", "created_at"]

    def get_is_favorite(self, obj):
        return obj.id in self.context.get("fav_ids", ())

    def validate_features(self, value):
        if not isinstance(value, list) or len(value) > 12 or not all(isinstance(x, str) and len(x) <= 40 for x in value):
            raise serializers.ValidationError("En fazla 12 adet, 40 karakterlik metin listesi olmalı.")
        return value

    def validate(self, attrs):
        inst = self.instance
        cat = attrs.get("cat", inst.cat if inst else None)
        typ = attrs.get("type", inst.type if inst else None)
        if cat and typ and typ not in TYPES_BY_CAT.get(cat, set()):
            raise serializers.ValidationError({"type": f"{cat} için geçerli türler: {', '.join(sorted(TYPES_BY_CAT[cat]))}"})
        return attrs

    def create(self, validated_data):
        req = self.context["request"]
        agent_id = validated_data.pop("agent_id", None)
        agent = req.user
        if agent_id is not None and req.user.role == "admin":
            agent = User.objects.filter(pk=agent_id, role="agent").first()
            if not agent:
                raise serializers.ValidationError({"agent_id": "Geçerli bir danışman seçin."})
        return Listing.objects.create(agent=agent, **validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("agent_id", None)  # ilan sahibi değiştirilemez
        return super().update(instance, validated_data)
