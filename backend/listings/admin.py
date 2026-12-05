from django.contrib import admin

from .models import Favorite, Listing, ListingImage


@admin.register(Listing)
class ListingAdmin(admin.ModelAdmin):
    list_display = ("title", "mode", "cat", "city", "price", "agent", "is_active")
    list_filter = ("mode", "cat", "is_active")
    search_fields = ("title", "city", "district")


admin.site.register(Favorite)
admin.site.register(ListingImage)
