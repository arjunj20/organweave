from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from .managers import UserManager
import uuid

class User(AbstractBaseUser, PermissionsMixin):

    class Roles(models.TextChoices):
        SYSTEM_ADMINISTRATOR = 'system_admin', 'System Administrator'
        TRANSPLANT_COORDINATOR = 'transplant_coordinator', 'Transplant Coordinator'
        OPO_COORDINATOR = 'opo_coordinator', 'OPO Coordinator'
        SURGEON = 'surgeon', 'Surgeon'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)

    email = models.EmailField(max_length=255, unique=True)
    phone = models.CharField(max_length=20, blank=True)

    role_name = models.CharField(
        max_length=50,
        choices=Roles.choices
    )

    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    email_verified = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']
