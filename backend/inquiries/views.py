from rest_framework import mixins, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from accounts.permissions import IsAdminRole, IsAgentOrAdmin

from .models import Inquiry
from .serializers import InquirySerializer


class InquiryViewSet(mixins.CreateModelMixin, mixins.ListModelMixin, mixins.RetrieveModelMixin,
                     mixins.DestroyModelMixin, viewsets.GenericViewSet):
    serializer_class = InquirySerializer

    def get_queryset(self):
        u = self.request.user
        qs = Inquiry.objects.select_related("listing")
        if u.role == "admin":
            return qs
        if u.role == "agent":
            return qs.filter(agent=u)
        return qs.filter(user=u)

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        if self.action == "destroy":
            return [IsAdminRole()]
        if self.action == "read":
            return [IsAgentOrAdmin()]
        return [IsAuthenticated()]

    def get_throttles(self):
        if self.action == "create":
            self.throttle_scope = "inquiry"
            return [ScopedRateThrottle()]
        return super().get_throttles()

    @action(detail=True, methods=["post"])
    def read(self, request, pk=None):
        inq = self.get_object()
        inq.is_read = True
        inq.save(update_fields=["is_read"])
        return Response({"is_read": True})
