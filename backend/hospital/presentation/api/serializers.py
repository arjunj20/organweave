from rest_framework import serializers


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