from rest_framework import serializers
from invitation.models import Invitation as InvitationModel
from django.utils import timezone



from rest_framework import serializers


class InvitationSerializer(serializers.Serializer):
    email = serializers.EmailField()

    role_name = serializers.ChoiceField(choices=[
        "transplant_coordinator",
        "opo_coordinator",
        "surgeon",
    ])

    hospital_id = serializers.UUIDField(required=False)

    def validate(self, attrs):
        request = self.context.get("request")
        user = request.user

        # System Admin can invite only Transplant Coordinators.
        if user.role_name == "system_admin":

            if attrs["role_name"] != "transplant_coordinator":
                raise serializers.ValidationError({
                    "role_name": "System Admin can invite only Transplant Coordinators."
                })

            if not attrs.get("hospital_id"):
                raise serializers.ValidationError({
                    "hospital_id": "Please select a hospital."
                })

        # Transplant Coordinator can invite OPO Coordinators and Surgeons.
        elif user.role_name == "transplant_coordinator":

            allowed_roles = ["opo_coordinator", "surgeon"]

            if attrs["role_name"] not in allowed_roles:
                raise serializers.ValidationError({
                    "role_name": "You can invite only OPO Coordinators or Surgeons."
                })

            if attrs.get("hospital_id"):
                raise serializers.ValidationError({
                    "hospital_id": "Hospital is assigned automatically."
                })

        else:
            raise serializers.ValidationError(
                "You are not allowed to create invitations."
            )

        return attrs


class InvitationVerifySerializer(serializers.Serializer):
    token = serializers.CharField(required=True, trim_whitespace=True)


class InvitationVerifySerializer(serializers.Serializer):

    token = serializers.CharField(required = True, trim_whitespace = True)


class InvitationManagementSerializer(serializers.ModelSerializer):

    hospital_name = serializers.CharField(
        source="hospital.official_name",
        read_only=True
    )

    display_status = serializers.SerializerMethodField()

    class Meta:
        model = InvitationModel
        fields = [
            "id",
            "email",
            "role_name",
            "hospital_name",
            "status",
            "display_status",
            "created_at",
            "expires_at",
            "last_sent_at",
            "accepted_at",
            "revoked_at",
        ]

    def get_display_status(self, obj):

        if obj.status == "PENDING" and obj.expires_at <= timezone.now():
            return "EXPIRED"

        return obj.status





from identity.models import User


class CoordinatorListSerializer(serializers.ModelSerializer):

    full_name = serializers.SerializerMethodField()
    hospital_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "first_name",
            "last_name",
            "full_name",
            "email",
            "phone",
            "is_active",
            "hospital_name",
            "created_at",
        ]

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"

    def get_hospital_name(self, obj):
        membership = obj.hospital_memberships.select_related(
            "hospital"
        ).first()

        if membership:
            return membership.hospital.official_name

        return None


class CoordinatorDetailSerializer(serializers.ModelSerializer):

    full_name = serializers.SerializerMethodField()
    hospitals = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "first_name",
            "last_name",
            "full_name",
            "email",
            "phone",
            "role_name",
            "is_active",
            "email_verified",
            "created_at",
            "updated_at",
            "hospitals",
        ]

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"

    def get_hospitals(self, obj):
        memberships = obj.hospital_memberships.select_related("hospital")

        return [
            {
                "id": str(membership.hospital.id),
                "hospital_name": membership.hospital.official_name,
                "hospital_code": membership.hospital.hospital_code,
                "hospital_status": membership.hospital.status,
            }
            for membership in memberships
        ]


class HospitalStaffListSerializer(serializers.ModelSerializer):

    full_name = serializers.SerializerMethodField()
    hospital_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "first_name",
            "last_name",
            "full_name",
            "email",
            "phone",
            "role_name",
            "is_active",
            "hospital_name",
            "created_at",
        ]

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"

    def get_hospital_name(self, obj):
        membership = obj.hospital_memberships.select_related(
            "hospital"
        ).first()

        if membership:
            return membership.hospital.official_name

        return None


class HospitalStaffDetailSerializer(serializers.ModelSerializer):

    full_name = serializers.SerializerMethodField()
    hospitals = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "first_name",
            "last_name",
            "full_name",
            "email",
            "phone",
            "role_name",
            "is_active",
            "email_verified",
            "created_at",
            "updated_at",
            "hospitals",
        ]

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"

    def get_hospitals(self, obj):
        memberships = obj.hospital_memberships.select_related("hospital")

        return [
            {
                "id": str(membership.hospital.id),
                "hospital_name": membership.hospital.official_name,
                "hospital_code": membership.hospital.hospital_code,
                "hospital_status": membership.hospital.status,
            }
            for membership in memberships
        ]
