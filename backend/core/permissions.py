
from rest_framework.permissions import BasePermission


class HasApplicationRole(BasePermission):

    allowed_roles = ()

    def has_permission(self, request, view):
        user = request.user

        return (
            user.is_authenticated
            and user.is_active
            and user.role_name in self.allowed_roles
        )


class IsSystemAdmin(HasApplicationRole):
    allowed_roles = ("system_admin",)


class IsTransplantCoordinator(HasApplicationRole):
    allowed_roles = ("transplant_coordinator",)


class IsOpoCoordinator(HasApplicationRole):
    allowed_roles = ("opo_coordinator",)


class IsSurgeon(HasApplicationRole):
    allowed_roles = ("surgeon",)


class CanCreateInvitation(HasApplicationRole):
    allowed_roles = (
        "system_admin",
        "transplant_coordinator",
    )
