
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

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


from invitation.infrastructure.security.invitation_token_provider import DjangoInvitationTokenProvider
from invitation.infrastructure.security.invitation_token_hash import DjangoInvitationTokenHash
from invitation.infrastructure.persistence.invitation_repo_impl import DjangoInvitationRepository
from invitation.infrastructure.email.django_invitation_email_sender import DjangoInvitationEmailSender
from invitation.application.use_cases.create_invitation import CreateInvitation

class RegisterHospitalView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        # Only System Admin can register hospitals.
        if request.user.role_name != "system_admin":
            return Response(
                {"error": "You are not allowed to register hospitals."},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = RegisterHospitalSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)
        validated_data = serializer.validated_data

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

        contact_info_data = validated_data["contact_info"]

        contact_info_dto = HospitalContactInfoDTO(
            official_email=contact_info_data["official_email"],
            official_phone=contact_info_data["official_phone"],
        )

        contact_person_data = validated_data.get("contact_person")

        contact_person_dto = None

        if contact_person_data is not None:
            contact_person_dto = HospitalContactPersonDTO(
                full_name=contact_person_data["full_name"],
                designation=contact_person_data["designation"],
                email=contact_person_data["email"],
                phone=contact_person_data["phone"],
            )

        dto = RegisterHospitalDTO(
            official_name=validated_data["official_name"],
            registration_id=validated_data["registration_id"],
            location=location_dto,
            contact_info=contact_info_dto,
            coordinator_email=validated_data["coordinator_email"],
            contact_person=contact_person_dto,
        )

        # Hospital dependencies
        repository = DjangoHospitalRepository()
        code_generator = DjangoHospitalCodeGenerator()

        # Invitation dependencies
        token_provider = DjangoInvitationTokenProvider()
        token_hash_provider = DjangoInvitationTokenHash()
        invitation_repository = DjangoInvitationRepository()
        email_sender = DjangoInvitationEmailSender()

        def create_invitation(invitation_dto):
            return CreateInvitation(
                invitation_dto=invitation_dto,
                token_provider=token_provider,
                token_hash_provider=token_hash_provider,
                invitation_repository=invitation_repository,
                email_sender=email_sender,
            )

        use_case = RegisterHospital(
            hospital_repository=repository,
            hospital_code_generator=code_generator,
            create_invitation_use_case=create_invitation,
        )

        hospital = use_case.execute(
            dto=dto,
            invited_by=request.user.id,
        )

        return Response(
            {
                "message": "Hospital registered successfully. Coordinator invitation has been created.",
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