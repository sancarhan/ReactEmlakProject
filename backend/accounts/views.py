from django.db.models import Count, Q
from rest_framework import generics, mixins, status, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from inquiries.models import Inquiry
from listings.models import Listing

from .models import User
from .permissions import IsAdminRole
from .serializers import (AdminUserSerializer, AgentSerializer, EmailTokenObtainPairSerializer,
                          RegisterSerializer, UserSerializer)


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "auth"

    def create(self, request, *args, **kwargs):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        user = ser.save()
        refresh = RefreshToken.for_user(user)
        return Response({"user": UserSerializer(user).data, "refresh": str(refresh),
                         "access": str(refresh.access_token)}, status=status.HTTP_201_CREATED)


class LoginView(TokenObtainPairView):
    serializer_class = EmailTokenObtainPairSerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "auth"


class MeView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]
    http_method_names = ["get", "patch", "head", "options"]

    def get_object(self):
        return self.request.user


class AgentListView(generics.ListAPIView):
    serializer_class = AgentSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        return (User.objects.filter(role="agent", is_active=True)
                .annotate(listing_count=Count("listings", filter=Q(listings__is_active=True)))
                .order_by("name"))


class AdminUserViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.UpdateModelMixin,
                       viewsets.GenericViewSet):
    queryset = User.objects.order_by("id")
    serializer_class = AdminUserSerializer
    permission_classes = [IsAdminRole]
    http_method_names = ["get", "patch", "head", "options"]


class AdminStatsView(APIView):
    permission_classes = [IsAdminRole]

    def get(self, request):
        return Response({
            "users": User.objects.count(),
            "agents": User.objects.filter(role="agent").count(),
            "listings": Listing.objects.count(),
            "inquiries": Inquiry.objects.count(),
            "listings_by_mode": dict(Listing.objects.values_list("mode").annotate(n=Count("id"))),
            "listings_by_category": dict(Listing.objects.values_list("cat").annotate(n=Count("id"))),
        })
