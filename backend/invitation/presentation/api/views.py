
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from datetime import timedelta
from django.conf import settings
from django.db import transaction
from django.utils import timezone
from identity.models import User
from django.db.models import Q
from django.shortcuts import get_object_or_404

from invitation.presentation.api.serializers import InvitationSerializer, InvitationVerifySerializer, InvitationManagementSerializer, CoordinatorDetailSerializer, CoordinatorListSerializer,HospitalStaffDetailSerializer, HospitalStaffListSerializer
from invitation.application.dto.create_invtation_dto import CreateInvitationDTO
from invitation.application.use_cases.create_invitation import CreateInvitation

from invitation.infrastructure.security.invitation_token_provider import DjangoInvitationTokenProvider
from invitation.infrastructure.security.invitation_token_hash import DjangoInvitationTokenHash
from invitation.infrastructure.persistence.invitation_repo_impl import DjangoInvitationRepository
from invitation.infrastructure.email.django_invitation_email_sender import DjangoInvitationEmailSender
from hospital.infrastructure.persistence.django_user_hospital_repository import DjangoUserHospitalRepository
from invitation.application.use_cases.verify_invitation import VerifyInvitation
from core.permissions import CanCreateInvitation
from invitation.presentation.pagination import InvitationPagination
from invitation.presentation.api.admn_usermanagement_pagination import CoordinatorPagination
from invitation.presentation.api.coordinator_staff_pagination import CoordinatorStaffPagination




class InvitationCreateView(APIView):

    permission_classes = [IsAuthenticated, CanCreateInvitation]

    def post(self, request):

        serializer = InvitationSerializer(
            data=request.data,
            context={"request": request}
        )
        serializer.is_valid(raise_exception=True)

        hospital_id = serializer.validated_data.get("hospital_id")

        if request.user.role_name == "transplant_coordinator":

            user_hospital_repository = DjangoUserHospitalRepository()

            user_hospital = user_hospital_repository.get_by_user_id(
                request.user.id
            )

            if user_hospital is None:
                return Response(
                    {"error": "You are not assigned to any hospital."},
                    status=status.HTTP_403_FORBIDDEN
                )

            hospital_id = user_hospital.hospital_id

        invitation_repository = DjangoInvitationRepository()

        if serializer.validated_data["role_name"] == "transplant_coordinator":

            if invitation_repository.has_active_transplant_coordinator(
                hospital_id
            ):
                return Response(
                    {
                        "error": "This hospital already has an active Transplant Coordinator."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            if invitation_repository.has_pending_coordinator_invitation(
                hospital_id
            ):
                return Response(
                    {
                        "error": "A pending Transplant Coordinator invitation already exists for this hospital."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

        invitation_dto = CreateInvitationDTO(
            email=serializer.validated_data["email"],
            role_name=serializer.validated_data["role_name"],
            hospital_id=hospital_id,
            invited_by=request.user.id
        )

        token_provider = DjangoInvitationTokenProvider()
        token_hash_provider = DjangoInvitationTokenHash()
        email_sender = DjangoInvitationEmailSender()

        create_invitation = CreateInvitation(
            invitation_dto=invitation_dto,
            token_provider=token_provider,
            token_hash_provider=token_hash_provider,
            invitation_repository=invitation_repository,
            email_sender=email_sender
        )


        try:

            result = create_invitation.execute()
        except ValueError as error:
            return Response(
                {"error": str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(
            {
                "message": "Invitation sent successfully",
                "invitation_id": str(result.id),
                "email": result.email
            },
            status=status.HTTP_201_CREATED
        )







from invitation.application.exceptions.invitation_exceptions import (
    InvitationNotFoundError,
    InvitationExpiredError,
    InvitationAlreadyProcessedError
)


class InvitationVerifyView(APIView):

    permission_classes = []

    def post(self, request):

        serializer = InvitationVerifySerializer(data=request.data)

        if serializer.is_valid():

            token = serializer.validated_data["token"]

            token_hash_provider = DjangoInvitationTokenHash()
            invitation_repo = DjangoInvitationRepository()

            verify_invitation = VerifyInvitation(
                token_hash_provider=token_hash_provider,
                invitation_repo=invitation_repo
            )

            try:
                invitation = verify_invitation.execute(token)

                return Response(
                    {
                        "valid": True,
                        "message": "Invitation verified successfully",
                       "invitation": {
                            "email": invitation.email,
                            "role_name": invitation.role_name,
                            "hospital_id": str(invitation.hospital_id),
                            "hospital_name": invitation.hospital_name
                        }
                    },
                    status=status.HTTP_200_OK
                )

            except InvitationNotFoundError as error:
                return Response(
                    {
                        "valid": False,
                        "message": str(error)
                    },
                    status=status.HTTP_404_NOT_FOUND
                )

            except InvitationExpiredError as error:
                return Response(
                    {
                        "valid": False,
                        "message": str(error)
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            except InvitationAlreadyProcessedError as error:
                return Response(
                    {
                        "valid": False,
                        "message": str(error)
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class InvitationManagementView(APIView):

    permission_classes = [IsAuthenticated, CanCreateInvitation]

    def get(self, request):

        invitation_repository = DjangoInvitationRepository()

        search = request.query_params.get("search", "")
        status_filter = request.query_params.get("status", "")

        if request.user.role_name == "system_admin":

            invitations = invitation_repository.get_management_invitations(
                role_names=["transplant_coordinator"],
                search=search,
                status_filter=status_filter)

        else:

            user_hospital_repository = DjangoUserHospitalRepository()

            user_hospital = user_hospital_repository.get_by_user_id(
                request.user.id
            )

            if user_hospital is None:
                return Response(
                    {"error": "You are not assigned to any hospital."},
                    status=status.HTTP_403_FORBIDDEN
                )

            invitations = invitation_repository.get_management_invitations(
                role_names=["opo_coordinator", "surgeon"],
                hospital_id=user_hospital.hospital_id,
                search=search,
                status_filter=status_filter
            )

        paginator = InvitationPagination()

        paginated_invitations = paginator.paginate_queryset(
            invitations, request
        )

        serializer = InvitationManagementSerializer(
            paginated_invitations,
            many=True
        )

        response = paginator.get_paginated_response(serializer.data)
        response.status_code = status.HTTP_200_OK
        return response


class InvitationResendView(APIView):

    permission_classes = [IsAuthenticated, CanCreateInvitation]

    @transaction.atomic
    def post(self, request, invitation_id):

        invitation_repository = DjangoInvitationRepository()

        invitation = invitation_repository.get_by_id(invitation_id)

        if invitation is None:
            return Response(
                {"error": "Invitation not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if request.user.role_name == "system_admin":

            if invitation.role_name != "transplant_coordinator":
                return Response(
                    {"error": "You cannot manage this invitation."},
                    status=status.HTTP_403_FORBIDDEN
                )

        else:

            user_hospital_repository = DjangoUserHospitalRepository()

            user_hospital = user_hospital_repository.get_by_user_id(
                request.user.id
            )

            if (
                user_hospital is None
                or invitation.hospital_id != user_hospital.hospital_id
                or invitation.role_name not in ["opo_coordinator", "surgeon"]
            ):
                return Response(
                    {"error": "You cannot manage this invitation."},
                    status=status.HTTP_403_FORBIDDEN
                )

        if invitation.status not in ["PENDING", "EXPIRED"]:
            return Response(
                {"error": "Only pending or expired invitations can be resent."},
                status=status.HTTP_400_BAD_REQUEST
            )

        token_provider = DjangoInvitationTokenProvider()
        token_hash_provider = DjangoInvitationTokenHash()
        email_sender = DjangoInvitationEmailSender()

        token = token_provider.generate_invitation_token()
        token_hash = token_hash_provider.hash_token(token)

        current_time = timezone.now()
        expires_at = current_time + timedelta(days=7)

        updated = invitation_repository.update_for_resend(
            invitation_id=invitation_id,
            token_hash=token_hash,
            expires_at=expires_at,
            last_sent_at=current_time
        )

        if not updated:
            return Response(
                {"error": "Unable to resend this invitation."},
                status=status.HTTP_400_BAD_REQUEST
            )

        invitation_url = (
            f"{settings.FRONTEND_URL}/accept-invitation?token={token}"
        )

        transaction.on_commit(
            lambda: email_sender.send_invitation_email(
                email=invitation.email,
                invitation_url=invitation_url
            )
        )

        return Response(
            {"message": "Invitation resent successfully."},
            status=status.HTTP_200_OK
        )


class InvitationRevokeView(APIView):

    permission_classes = [IsAuthenticated, CanCreateInvitation]

    def post(self, request, invitation_id):

        invitation_repository = DjangoInvitationRepository()

        invitation = invitation_repository.get_by_id(invitation_id)

        if invitation is None:
            return Response(
                {"error": "Invitation not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if request.user.role_name == "system_admin":

            if invitation.role_name != "transplant_coordinator":
                return Response(
                    {"error": "You cannot manage this invitation."},
                    status=status.HTTP_403_FORBIDDEN
                )

        else:

            user_hospital_repository = DjangoUserHospitalRepository()

            user_hospital = user_hospital_repository.get_by_user_id(
                request.user.id
            )

            if (
                user_hospital is None
                or invitation.hospital_id != user_hospital.hospital_id
                or invitation.role_name not in ["opo_coordinator", "surgeon"]
            ):
                return Response(
                    {"error": "You cannot manage this invitation."},
                    status=status.HTTP_403_FORBIDDEN
                )

        updated = invitation_repository.revoke(
            invitation_id=invitation_id,
            revoked_by_id=request.user.id
        )

        if not updated:
            return Response(
                {"error": "Only pending invitations can be revoked."},
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(
            {"message": "Invitation revoked successfully."},
            status=status.HTTP_200_OK
        )






class AdminCoordinatorListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role_name != User.Roles.SYSTEM_ADMINISTRATOR:
            return Response(
                {"error": "You do not have permission to access this resource."},
                status=status.HTTP_403_FORBIDDEN
            )

        coordinators = User.objects.filter(
            role_name=User.Roles.TRANSPLANT_COORDINATOR
        )        

        search = request.query_params.get("search")

        if search:
            coordinators = coordinators.filter(
                Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
                | Q(email__icontains=search)
            )

        account_status = request.query_params.get("status")

        if account_status == "active":
            coordinators = coordinators.filter(is_active=True)

        elif account_status == "inactive":
            coordinators = coordinators.filter(is_active=False)

        coordinators = coordinators.order_by("-created_at")

        paginator = CoordinatorPagination()
        paginated_coordinators = paginator.paginate_queryset(
            coordinators,
            request
        )

        serializer = CoordinatorListSerializer(
            paginated_coordinators,
            many=True
        )

        response = paginator.get_paginated_response(serializer.data)
        response.status_code = status.HTTP_200_OK
        return response



class AdminCoordinatorDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, coordinator_id):

        if request.user.role_name != User.Roles.SYSTEM_ADMINISTRATOR:
            return Response(
                {"error": "You do not have permission to access this resource."},
                status=status.HTTP_403_FORBIDDEN
            )

        coordinator = get_object_or_404(
            User,
            id=coordinator_id,
            role_name=User.Roles.TRANSPLANT_COORDINATOR
        )

        serializer = CoordinatorDetailSerializer(coordinator)

        return Response(serializer.data)


class AdminCoordinatorStatusView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, coordinator_id):

        if request.user.role_name != User.Roles.SYSTEM_ADMINISTRATOR:
            return Response(
                {"error": "You do not have permission to access this resource."},
                status=status.HTTP_403_FORBIDDEN
            )
        coordinator = get_object_or_404(
            User,
            id=coordinator_id,
            role_name=User.Roles.TRANSPLANT_COORDINATOR
        )

        is_active = request.data.get("is_active")

        if is_active is not True and is_active is not False:
            return Response(
                {"error": "Please provide a valid account status."},
                status=status.HTTP_400_BAD_REQUEST
            )
        coordinator.is_active = is_active
        coordinator.save()

        if is_active:
            message = "Coordinator activated successfully."
        else:
            message = "Coordinator deactivated successfully."

        return Response(
            {
                "message": message,
                "id": str(coordinator.id),
                "is_active": coordinator.is_active
            },
            status=status.HTTP_200_OK
        )



class CoordinatorStaffListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        print("COORDINATOR STAFF VIEW CALLED")

        if request.user.role_name != User.Roles.TRANSPLANT_COORDINATOR:
            return Response(
                {"error": "You do not have permission to access this resource."},
                status=status.HTTP_403_FORBIDDEN
            )

        membership = request.user.hospital_memberships.select_related(
            "hospital"
        ).first()

        if not membership:
            return Response(
                {"error": "No hospital is assigned to your account."},
                status=status.HTTP_400_BAD_REQUEST
            )

        staff = User.objects.filter(
            role_name__in=[
                User.Roles.OPO_COORDINATOR,
                User.Roles.SURGEON
            ],
            hospital_memberships__hospital=membership.hospital
        ).distinct()

        search = request.query_params.get("search")

        if search:
            staff = staff.filter(
                Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
                | Q(email__icontains=search)
            )

        account_status = request.query_params.get("status")

        if account_status == "active":
            staff = staff.filter(is_active=True)

        elif account_status == "inactive":
            staff = staff.filter(is_active=False)

        role = request.query_params.get("role")

        if role in [
            User.Roles.OPO_COORDINATOR,
            User.Roles.SURGEON
        ]:
            staff = staff.filter(role_name=role)

        staff = staff.order_by("-created_at", "-id")

        paginator = CoordinatorStaffPagination()
        paginated_staffs = paginator.paginate_queryset(
            staff,
            request
        )

        serializer = HospitalStaffListSerializer(
            paginated_staffs,
            many=True
        )
        response = paginator.get_paginated_response(serializer.data)
        response.status_code = status.HTTP_200_OK
        return response


class CoordinatorStaffDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, staff_id):

        if request.user.role_name != User.Roles.TRANSPLANT_COORDINATOR:
            return Response(
                {"error": "You do not have permission to access this resource."},
                status=status.HTTP_403_FORBIDDEN
            )

        membership = request.user.hospital_memberships.select_related(
            "hospital"
        ).first()

        if not membership:
            return Response(
                {"error": "No hospital is assigned to your account."},
                status=status.HTTP_400_BAD_REQUEST
            )

        staff = get_object_or_404(
            User.objects.filter(
                role_name__in=[
                    User.Roles.OPO_COORDINATOR,
                    User.Roles.SURGEON
                ],
                hospital_memberships__hospital=membership.hospital
            ).distinct(),
            id=staff_id
        )

        serializer = HospitalStaffDetailSerializer(staff)

        return Response(serializer.data)


class CoordinatorStaffStatusView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, staff_id):

        if request.user.role_name != User.Roles.TRANSPLANT_COORDINATOR:
            return Response(
                {"error": "You do not have permission to access this resource."},
                status=status.HTTP_403_FORBIDDEN
            )

        membership = request.user.hospital_memberships.select_related(
            "hospital"
        ).first()

        if not membership:
            return Response(
                {"error": "No hospital is assigned to your account."},
                status=status.HTTP_400_BAD_REQUEST
            )

        staff = get_object_or_404(
            User.objects.filter(
                role_name__in=[
                    User.Roles.OPO_COORDINATOR,
                    User.Roles.SURGEON
                ],
                hospital_memberships__hospital=membership.hospital
            ),
            id=staff_id
        )

        is_active = request.data.get("is_active")

        if is_active is not True and is_active is not False:
            return Response(
                {"error": "Please provide a valid account status."},
                status=status.HTTP_400_BAD_REQUEST
            )

        staff.is_active = is_active
        staff.save(update_fields=["is_active", "updated_at"])

        message = (
            "Staff account activated successfully."
            if is_active
            else "Staff account deactivated successfully."
        )

        return Response(
            {
                "message": message,
                "id": str(staff.id),
                "is_active": staff.is_active
            },
            status=status.HTTP_200_OK
        )
