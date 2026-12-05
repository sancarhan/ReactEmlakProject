import os
import random
import uuid

from django.conf import settings
from django.core.validators import MinValueValidator
from django.db import models
from django.db.models.signals import post_delete
from django.dispatch import receiver

TYPES_BY_CAT = {"Konut": {"Daire", "Villa", "Müstakil"}, "Arsa": {"Arsa"}, "İşyeri": {"Dükkan", "Ofis"}}


def random_hue():
    return random.randint(0, 359)


class Listing(models.Model):
    class Category(models.TextChoices):
        KONUT = "Konut", "Konut"
        ARSA = "Arsa", "Arsa"
        ISYERI = "İşyeri", "İşyeri"

    class Mode(models.TextChoices):
        SATILIK = "Satılık", "Satılık"
        KIRALIK = "Kiralık", "Kiralık"

    agent = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="listings")
    title = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    city = models.CharField(max_length=60)
    district = models.CharField(max_length=60)
    cat = models.CharField(max_length=10, choices=Category.choices)
    type = models.CharField(max_length=20)
    mode = models.CharField(max_length=10, choices=Mode.choices)
    price = models.PositiveBigIntegerField(validators=[MinValueValidator(1)])
    m2 = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    beds = models.PositiveSmallIntegerField(default=0)
    baths = models.PositiveSmallIntegerField(default=0)
    hue = models.PositiveSmallIntegerField(default=random_hue)
    features = models.JSONField(default=list, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["mode", "cat"]), models.Index(fields=["city"])]

    def __str__(self):
        return self.title


class Favorite(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="favorites")
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name="favorites")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [models.UniqueConstraint(fields=["user", "listing"], name="unique_favorite")]


def listing_image_path(instance, filename):
    ext = os.path.splitext(filename)[1].lower() or ".jpg"
    return f"listings/{instance.listing_id}/{uuid.uuid4().hex}{ext}"


class ListingImage(models.Model):
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to=listing_image_path)
    position = models.PositiveSmallIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["position", "id"]


@receiver(post_delete, sender=ListingImage)
def delete_image_file(sender, instance, **kwargs):
    if instance.image:
        instance.image.delete(save=False)
