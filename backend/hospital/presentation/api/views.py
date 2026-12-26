
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .serializers import RegisterHospitalSerializer, HospitalListSerializer, HospitalDetailSerializer, UpdateHospitalSerializer
from hospital.models import Hospital as DjangoHopsital

from hospital.application.dto.register_hospital_dto import (
    RegisterHospitalDTO,
    HospitalLocationDTO,
    HospitalContactInfoDTO,
    HospitalContactPersonDTO,
)

from hospital.application.use_cases.register_hospital import RegisterHospital

from hospital.infrastructure.persistence.repositories import DjangoHospitalRepository

from hospital.infrastructure.services.hospital_code_generator import DjangoHospitalCodeGenerator
from hospital.application.use_cases.list_hospitals import ListHospitals
from hospital.application.use_cases.update_hospital_status import UpdateHospitalStatus
from hospital.application.use_cases.get_hospital import GetHospital
from hospital.infrastructure.persistence.django_user_hospital_repository import DjangoUserHospitalRepository
from hospital.application.use_cases.get_hospital_coordinator import GetHospitalCoordinator
from hospital.application.dto.update_hospital_dto import UpdateHospitalDTO
from hospital.application.use_cases.update_hospital import UpdateHospital


from invitation.infrastructure.security.invitation_token_provider import DjangoInvitationTokenProvider
from invitation.infrastructure.security.invitation_token_hash import DjangoInvitationTokenHash
from invitation.infrastructure.persistence.invitation_repo_impl import DjangoInvitationRepository
from invitation.infrastructure.email.django_invitation_email_sender import DjangoInvitationEmailSender
from invitation.application.use_cases.create_invitation import CreateInvitation
from core.permissions import IsSystemAdmin




class RegisterHospitalView(APIView):

    permission_classes = [IsAuthenticated, IsSystemAdmin]

    def post(self, request):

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

        repository = DjangoHospitalRepository()
        code_generator = DjangoHospitalCodeGenerator()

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



class HospitalListView(APIView):

    permission_classes = [IsSystemAdmin]

    def get(self, request):

        hospital_repository = DjangoHospitalRepository()

        list_hospitals = ListHospitals(
            hospital_repository=hospital_repository
        )

        hospitals = list_hospitals.execute()

        serializer = HospitalListSerializer(
            hospitals,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

class UpdateHospitalStatusView(APIView):

    permission_classes = [IsSystemAdmin]

    def patch(self, request, hospital_id):

        new_status = request.data.get("status")

        hospital_repository = DjangoHospitalRepository()

        update_status = UpdateHospitalStatus(
            hospital_repository=hospital_repository
        )

        hospital = update_status.execute(
            hospital_id=hospital_id,
            new_status=new_status
        )

        if hospital is None:
            return Response(
                {"error": "Hospital not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response(
            {
                "message": "Hospital status updated successfully.",
                "hospital_id": str(hospital.id),
                "status": hospital.status
            },
            status=status.HTTP_200_OK
        )


    
class HospitalDetailView(APIView):

    permission_classes = [IsSystemAdmin]

    def get(self, request, hospital_id):

        hospital_repository = DjangoHospitalRepository()

        get_hospital = GetHospital(
            hospital_repository=hospital_repository
        )

        hospital = get_hospital.execute(hospital_id)

        if hospital is None:
            return Response(
                {"error": "Hospital not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        user_hospital_repository = DjangoUserHospitalRepository()
        invitation_repository = DjangoInvitationRepository()

        get_hospital_coordinator = GetHospitalCoordinator(
            user_hospital_repository=user_hospital_repository,
            invitation_repository=invitation_repository
        )

        coordinator = get_hospital_coordinator.execute(hospital_id)

        serializer = HospitalDetailSerializer(
            hospital,
            context={
                "coordinator": coordinator
            }
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )



class UpdateHospitalView(APIView):

    def put(self, request, hospital_id):

        serializer = UpdateHospitalSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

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

        dto = UpdateHospitalDTO(
            hospital_id=hospital_id,
            official_name=validated_data["official_name"],
            registration_id=validated_data["registration_id"],
            status=validated_data["status"],
            location=location_dto,
            contact_info=contact_info_dto,
            contact_person=contact_person_dto,
        )

        hospital_repository = DjangoHospitalRepository()

        use_case = UpdateHospital(
            hospital_repo=hospital_repository
        )

        updated_hospital = use_case.execute(dto)

        if updated_hospital is None:
            return Response(
                {"error": "Hospital not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response(
            {
                "message": "Hospital updated successfully",
                "hospital_id": str(updated_hospital.id),
            },
            status=status.HTTP_200_OK
        )
