from django.contrib import admin

from .models import Inquiry


@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "listing", "agent", "is_read", "created_at")
    list_filter = ("is_read",)
