
from datetime import timedelta
from uuid import uuid4

from django.conf import settings
from django.utils import timezone

from invitation.domain.entities.invitation import (Invitation,InvitationStatus)

from django.db import transaction


class CreateInvitation:

    def __init__(self, invitation_dto, token_provider, token_hash_provider,invitation_repository,email_sender):
        self.invitation_dto = invitation_dto
        self.token_provider = token_provider
        self.token_hash_provider = token_hash_provider
        self.invitation_repository = invitation_repository
        self.email_sender = email_sender
        
    @transaction.atomic
    def execute(self):
        token = self.token_provider.generate_invitation_token()
        token_hash = self.token_hash_provider.hash_token(token)
        current_time = timezone.now()
        expires_at = current_time + timedelta(days=7)
        invitation = Invitation(
            id=uuid4(),
            email=self.invitation_dto.email,
            role_name=self.invitation_dto.role_name,
            hospital_id=self.invitation_dto.hospital_id,
            token_hash=token_hash,
            status=InvitationStatus.PENDING,
            created_at=current_time,
            updated_at=current_time,
            expires_at=expires_at,
            last_sent_at=current_time,
            invited_by=self.invitation_dto.invited_by,
            accepted_at=None,
            revoked_at=None,
            revoked_by_id=None
        )
        saved_invitation = self.invitation_repository.create(invitation)

        invitation_url = (
            f"{settings.FRONTEND_URL}/accept-invitation?token={token}"
        )

        transaction.on_commit(
            lambda: self.email_sender.send_invitation_email(
                email=saved_invitation.email,
                invitation_url=invitation_url
            )
        )

        return saved_invitation
