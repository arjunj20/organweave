
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .serializers import RegisterHospitalSerializer

from hospital.application.dto.register_hospital_dto import (
    RegisterHospitalDTO,
    HospitalLocationDTO,
    HospitalContactInfoDTO,
    HospitalContactPersonDTO,
)

from hospital.application.use_cases.register_hospital import RegisterHospital

from hospital.infrastructure.persistence.repositories import DjangoHospitalRepository

from hospital.infrastructure.services.hospital_code_generator import DjangoHospitalCodeGenerator


class RegisterHospitalView(APIView):

    def post(self, request):

        # 1. Validate incoming request
        serializer = RegisterHospitalSerializer(data=request.data)

        if serializer.is_valid():
            validated_data = serializer.validated_data
        else:
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        # 2. Convert location data into DTO
        location_data = validated_data["location"]

        location_dto = HospitalLocationDTO(
            country=location_data["country"],
            state=location_data["state"],
            district=location_data["district"],
            city=location_data["city"],
            postal_code=location_data["postal_code"],
            address_line_1=location_data["address_line_1"],
            address_line_2=location_data.get("address_line_2", ""),
            latitude=location_data["latitude"],
            longitude=location_data["longitude"],
        )

        # 3. Convert contact information into DTO
        contact_info_data = validated_data["contact_info"]

        contact_info_dto = HospitalContactInfoDTO(
            official_email=contact_info_data["official_email"],
            official_phone=contact_info_data["official_phone"],
        )

        # 4. Convert optional contact person into DTO
        contact_person_data = validated_data.get("contact_person")

        contact_person_dto = None

        if contact_person_data is not None:
            contact_person_dto = HospitalContactPersonDTO(
                full_name=contact_person_data["full_name"],
                designation=contact_person_data["designation"],
                email=contact_person_data["email"],
                phone=contact_person_data["phone"],
            )

        # 5. Create the main registration DTO
        dto = RegisterHospitalDTO(
            official_name=validated_data["official_name"],
            registration_id=validated_data["registration_id"],
            location=location_dto,
            contact_info=contact_info_dto,
            contact_person=contact_person_dto,
        )

        # 6. Create dependencies
        repository = DjangoHospitalRepository()
        code_generator = DjangoHospitalCodeGenerator()

        # 7. Create and execute use case
        use_case = RegisterHospital(
            hospital_repository=repository,
            hospital_code_generator=code_generator,
        )

        hospital = use_case.execute(dto)

        # 8. Return response
        return Response(
            {
                "message": "Hospital registered successfully",
                "hospital": {
                    "id": str(hospital.id),
                    "hospital_code": hospital.hospital_code,
                    "official_name": hospital.official_name,
                    "registration_id": hospital.registration_id,
                    "status": hospital.status,
                },
            },
            status=status.HTTP_201_CREATED,
        )
