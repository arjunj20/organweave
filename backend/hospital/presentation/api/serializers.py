from rest_framework import serializers
from hospital.models import Hospital, HospitalLocation, HospitalContactPerson

class HospitalLocationSerializer(serializers.Serializer):

    country = serializers.CharField(max_length=100)
    state = serializers.CharField(max_length=100)
    district = serializers.CharField(max_length=100)
    city = serializers.CharField(max_length=100)

    postal_code = serializers.CharField(max_length=10)

    address_line_1 = serializers.CharField(max_length=255)
    address_line_2 = serializers.CharField(max_length=255,required=False,allow_blank=True)

    latitude = serializers.DecimalField(max_digits=9,decimal_places=6)

    longitude = serializers.DecimalField(max_digits=9,decimal_places=6)


class HospitalContactInfoSerializer(serializers.Serializer):

    official_email = serializers.EmailField(max_length=255)
    official_phone = serializers.CharField(max_length=20)


class HospitalContactPersonSerializer(serializers.Serializer):

    full_name = serializers.CharField(max_length=200)
    designation = serializers.CharField(max_length=100)
    email = serializers.EmailField(max_length=255)
    phone = serializers.CharField(max_length=20)


class RegisterHospitalSerializer(serializers.Serializer):

    official_name = serializers.CharField(max_length=255)
    registration_id = serializers.CharField(max_length=100)
    coordinator_email = serializers.EmailField(max_length=255)


    location = HospitalLocationSerializer()

    contact_info = HospitalContactInfoSerializer()

    contact_person = HospitalContactPersonSerializer(required=False, allow_null=True)

class HospitalListSerializer(serializers.ModelSerializer):

    class Meta:
        model = Hospital
        fields = [
            "id",
            "hospital_code",
            "official_name",
            "registration_id",
            "status",
            "created_at",
        ]

class HospitalLocationDetailSerializer(serializers.ModelSerializer):

    latitude = serializers.SerializerMethodField()
    longitude = serializers.SerializerMethodField()

    class Meta:
        model = HospitalLocation
        fields = [
            "country",
            "state",
            "district",
            "city",
            "postal_code",
            "address_line_1",
            "address_line_2",
            "latitude",
            "longitude",
        ]

    def get_latitude(self, obj):
        return obj.location.y if obj.location else None

    def get_longitude(self, obj):
        return obj.location.x if obj.location else None


class HospitalDetailSerializer(serializers.ModelSerializer):

    location = HospitalLocationDetailSerializer(read_only=True)
    contact_info = HospitalContactInfoSerializer(read_only=True)
    contact_person = serializers.SerializerMethodField()
    coordinator = serializers.SerializerMethodField()

    class Meta:
        model = Hospital
        fields = [
            "id",
            "hospital_code",
            "official_name",
            "registration_id",
            "status",
            "created_at",
            "updated_at",
            "location",
            "contact_info",
            "contact_person",
            "coordinator",
        ]

    def get_contact_person(self, obj):
        try:
            contact_person = obj.contact_person
        except HospitalContactPerson.DoesNotExist:
            return None

        return HospitalContactPersonSerializer(contact_person).data

    def get_coordinator(self, obj):
        return self.context.get("coordinator")

class UpdateHospitalSerializer(serializers.Serializer):


    official_name = serializers.CharField(max_length=255)
    registration_id = serializers.CharField(max_length=100)
    status = serializers.ChoiceField(
        choices=[("ACTIVE", "Active"),("INACTIVE", "Inactive"),]
    )

    location = HospitalLocationSerializer()
    contact_info = HospitalContactInfoSerializer()
    contact_person = HospitalContactPersonSerializer(
        required=False,
        allow_null=True
    )