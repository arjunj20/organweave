from django.db import models
from django.conf import settings

import uuid
from django.contrib.gis.db import models as gis_models


class Hospital(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"

    id = models.UUIDField(primary_key=True,
        default=uuid.uuid4,
        editable=False)

    hospital_code = models.CharField(
        max_length=30,
        unique=True
    )

    official_name = models.CharField(max_length=255)

    registration_id = models.CharField(max_length=100)

    status = models.CharField(
        max_length=30,
        choices=Status.choices,
        default=Status.ACTIVE
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)


class HospitalLocation(models.Model):

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    hospital = models.OneToOneField(
        Hospital,
        on_delete=models.CASCADE,
        related_name="location"
    )

    country = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    district = models.CharField(max_length=100)
    city = models.CharField(max_length=100)

    postal_code = models.CharField(max_length=10)

    address_line_1 = models.CharField(max_length=255)
    address_line_2 = models.CharField(
        max_length=255,
        blank=True
    )

    location = gis_models.PointField(
        geography=True,
        srid=4326
    )


class HospitalContactInfo(models.Model):

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    hospital = models.OneToOneField(
        Hospital,
        on_delete=models.CASCADE,
        related_name="contact_info"
    )

    official_email = models.EmailField(max_length=255)

    official_phone = models.CharField(max_length=20)

    updated_at = models.DateTimeField(auto_now=True)


class HospitalContactPerson(models.Model):

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    hospital = models.OneToOneField(
        Hospital,
        on_delete=models.CASCADE,
        related_name="contact_person"
    )

    full_name = models.CharField(max_length=200)

    designation = models.CharField(max_length=100)

    email = models.EmailField(max_length=255)

    phone = models.CharField(max_length=20)

    created_at = models.DateTimeField(auto_now_add=True)


class UserHospital(models.Model):

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="hospital_memberships"
    )

    hospital = models.ForeignKey(
        "hospital.Hospital",
        on_delete=models.CASCADE,
        related_name="user_memberships"
    )

    created_at = models.DateTimeField(auto_now_add=True)