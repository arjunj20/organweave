from invitation.domain.entities.invitation import (
    Invitation as InvitationEntity,
    InvitationStatus
)
from invitation.domain.interfaces.invitation_repository import InvitationRepository
from invitation.models import Invitation as InvitationModel
from django.utils import timezone
from hospital.models import UserHospital
from django.db.models import Q
from identity.models import User



class DjangoInvitationRepository(InvitationRepository):

    def create(self, invitation: InvitationEntity) -> InvitationEntity:

        email = invitation.email.strip().lower()

        if User.objects.filter(email__iexact=email).exists():
            raise ValueError("This email address is already registered.")

        invitation_obj = InvitationModel.objects.create(
            id=invitation.id,
            email=invitation.email,
            role_name=invitation.role_name,
            hospital_id=invitation.hospital_id,
            token_hash=invitation.token_hash,
            status=invitation.status.value,
            expires_at=invitation.expires_at,
            last_sent_at=invitation.last_sent_at,
            accepted_at=invitation.accepted_at,
            revoked_at=invitation.revoked_at,
            revoked_by_id=invitation.revoked_by_id,
            invited_by_id=invitation.invited_by
        )

        return InvitationEntity(
            id=invitation_obj.id,
            email=invitation_obj.email,
            role_name=invitation_obj.role_name,
            hospital_id=invitation_obj.hospital_id,
            token_hash=invitation_obj.token_hash,
            status=InvitationStatus(invitation_obj.status),
            created_at=invitation_obj.created_at,
            updated_at=invitation_obj.updated_at,
            expires_at=invitation_obj.expires_at,
            last_sent_at=invitation_obj.last_sent_at,
            accepted_at=invitation_obj.accepted_at,
            revoked_at=invitation_obj.revoked_at,
            revoked_by_id=invitation_obj.revoked_by_id,
            invited_by=invitation_obj.invited_by_id
        )

    def get_invitation_details(self, token_hash: str):

        invitation_obj = InvitationModel.objects.filter(token_hash=token_hash).select_related("hospital").first()

        if invitation_obj is None:
            return None

        return InvitationEntity(
            id=invitation_obj.id,
            email=invitation_obj.email,
            role_name=invitation_obj.role_name,
            hospital_id=invitation_obj.hospital_id,
            hospital_name=invitation_obj.hospital.official_name,
            token_hash=invitation_obj.token_hash,
            status=InvitationStatus(invitation_obj.status),
            created_at=invitation_obj.created_at,
            updated_at=invitation_obj.updated_at,
            expires_at=invitation_obj.expires_at,
            last_sent_at=invitation_obj.last_sent_at,
            accepted_at=invitation_obj.accepted_at,
            revoked_at=invitation_obj.revoked_at,
            revoked_by_id=invitation_obj.revoked_by_id,
            invited_by=invitation_obj.invited_by_id
        )

    def get_latest_by_hospital_and_role(self, hospital_id, role_name):

        invitation_obj = (
            InvitationModel.objects
            .filter(
                hospital_id=hospital_id,
                role_name=role_name
            )
            .order_by("-created_at")
            .first()
        )

        if invitation_obj is None:
            return None

        return InvitationEntity(
            id=invitation_obj.id,
            email=invitation_obj.email,
            role_name=invitation_obj.role_name,
            hospital_id=invitation_obj.hospital_id,
            token_hash=invitation_obj.token_hash,
            status=InvitationStatus(invitation_obj.status),
            created_at=invitation_obj.created_at,
            updated_at=invitation_obj.updated_at,
            expires_at=invitation_obj.expires_at,
            last_sent_at=invitation_obj.last_sent_at,
            accepted_at=invitation_obj.accepted_at,
            revoked_at=invitation_obj.revoked_at,
            revoked_by_id=invitation_obj.revoked_by_id,
            invited_by=invitation_obj.invited_by_id
        )


    def mark_as_accepted(self, invitation_id):
        return InvitationModel.objects.filter(
            id=invitation_id,
            status="PENDING"
        ).update(
            status="ACCEPTED",
            accepted_at=timezone.now(),
            updated_at=timezone.now()
        )

    def get_management_invitations(self, role_names, hospital_id=None, search="", status_filter=""):

        invitations = InvitationModel.objects.filter(
            role_name__in=role_names
        ).select_related("hospital").order_by("-created_at")

        if hospital_id is not None:
            invitations = invitations.filter(hospital_id=hospital_id)

        if search:
            invitations = invitations.filter(
                Q(email__icontains=search)|
                Q(hospital__official_name__icontains=search)|
                Q(role_name__icontains=search)
            )
        if status_filter:
            invitations = invitations.filter(
                status = status_filter
            )

        return invitations


    def get_by_id(self, invitation_id):
        return InvitationModel.objects.filter(
            id=invitation_id
        ).first()


    def update_for_resend(self, invitation_id, token_hash, expires_at, last_sent_at):

        return InvitationModel.objects.filter(
            id=invitation_id,
            status__in=["PENDING", "EXPIRED"]
        ).update(
            token_hash=token_hash,
            status="PENDING",
            expires_at=expires_at,
            last_sent_at=last_sent_at,
            updated_at=timezone.now()
        )


    def revoke(self, invitation_id, revoked_by_id):

        return InvitationModel.objects.filter(
            id=invitation_id,
            status="PENDING"
        ).update(
            status="REVOKED",
            revoked_by_id=revoked_by_id,
            revoked_at=timezone.now(),
            updated_at=timezone.now()
        )

    def has_active_transplant_coordinator(self, hospital_id):

        return UserHospital.objects.filter(
            hospital_id=hospital_id,
            user__role_name="transplant_coordinator",
            user__is_active=True
        ).exists()


    def has_pending_coordinator_invitation(self, hospital_id):

        return InvitationModel.objects.filter(
            hospital_id=hospital_id,
            role_name="transplant_coordinator",
            status="PENDING",
            expires_at__gt=timezone.now()
        ).exists()