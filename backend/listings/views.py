from django.db.models import Q
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import generics, viewsets
from rest_framework.decorators import action
from rest_framework.filters import OrderingFilter, SearchFilter
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from accounts.permissions import IsAgentOrAdmin, IsOwnerOrAdmin

from .filters import ListingFilter
from .models import Favorite, Listing
from .serializers import ListingSerializer


def favorite_ids(request):
    u = request.user
    if not u.is_authenticated:
        return set()
    return set(Favorite.objects.filter(user=u).values_list("listing_id", flat=True))


class ListingViewSet(viewsets.ModelViewSet):
    serializer_class = ListingSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = ListingFilter
    search_fields = ["title", "city", "district", "description"]
    ordering_fields = ["price", "m2", "created_at"]
    ordering = ["-created_at"]

    def get_queryset(self):
        qs = Listing.objects.select_related("agent")
        u = self.request.user
        if not (u.is_authenticated and u.role == "admin"):
            cond = Q(is_active=True)
            if u.is_authenticated:
                cond |= Q(agent=u)  # danışman kendi pasif ilanlarını da görür
            qs = qs.filter(cond)
        if self.request.query_params.get("mine") == "1" and u.is_authenticated:
            qs = qs.filter(agent=u)
        return qs

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            return [AllowAny()]
        if self.action == "create":
            return [IsAgentOrAdmin()]
        if self.action == "favorite":
            return [IsAuthenticated()]
        return [IsAuthenticated(), IsOwnerOrAdmin()]

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["fav_ids"] = favorite_ids(self.request)
        return ctx

    @action(detail=True, methods=["post"])
    def favorite(self, request, pk=None):
        listing = self.get_object()
        fav, created = Favorite.objects.get_or_create(user=request.user, listing=listing)
        if not created:
            fav.delete()
        return Response({"is_favorite": created})


class FavoriteListView(generics.ListAPIView):
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = None

    def get_queryset(self):
        return (Listing.objects.select_related("agent")
                .filter(favorites__user=self.request.user, is_active=True).order_by("-favorites__created_at"))

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["fav_ids"] = favorite_ids(self.request)
        return ctx
