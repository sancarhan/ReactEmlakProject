from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import FavoriteListView, ListingViewSet

router = DefaultRouter()
router.register("listings", ListingViewSet, basename="listing")

urlpatterns = [path("favorites/", FavoriteListView.as_view(), name="favorites")] + router.urls
