from rest_framework.permissions import BasePermission


def _role(request):
    u = request.user
    return u.role if u and u.is_authenticated else None


class IsAdminRole(BasePermission):
    def has_permission(self, request, view):
        return _role(request) == "admin"


class IsAgentOrAdmin(BasePermission):
    def has_permission(self, request, view):
        return _role(request) in ("agent", "admin")


class IsOwnerOrAdmin(BasePermission):
    """Nesne sahibi danışman (obj.agent) veya admin."""

    def has_permission(self, request, view):
        return _role(request) is not None

    def has_object_permission(self, request, view, obj):
        return _role(request) == "admin" or obj.agent_id == request.user.id
