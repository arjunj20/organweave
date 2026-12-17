
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from invitation.presentation.api.serializers import InvitationSerializer, InvitationVerifySerializer
from invitation.application.dto.create_invtation_dto import CreateInvitationDTO
from invitation.application.use_cases.create_invitation import CreateInvitation

from invitation.infrastructure.security.invitation_token_provider import DjangoInvitationTokenProvider
from invitation.infrastructure.security.invitation_token_hash import DjangoInvitationTokenHash
from invitation.infrastructure.persistence.invitation_repo_impl import DjangoInvitationRepository
from invitation.infrastructure.email.django_invitation_email_sender import DjangoInvitationEmailSender
from invitation.application.use_cases.verify_invitation import VerifyInvitation

class InvitationCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = InvitationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        invitation_dto = CreateInvitationDTO(
            email=serializer.validated_data["email"],
            role_name=serializer.validated_data["role_name"],
            hospital_id=serializer.validated_data["hospital_id"],
            invited_by=request.user.id
        )

        token_provider = DjangoInvitationTokenProvider()
        token_hash_provider = DjangoInvitationTokenHash()
        invitation_repository = DjangoInvitationRepository()
        email_sender = DjangoInvitationEmailSender()

        create_invitation = CreateInvitation(
            invitation_dto=invitation_dto,
            token_provider=token_provider,
            token_hash_provider=token_hash_provider,
            invitation_repository=invitation_repository,
            email_sender=email_sender
        )

        result = create_invitation.execute()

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

