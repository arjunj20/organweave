
from django.utils import timezone

from invitation.domain.entities.invitation import InvitationStatus
from invitation.application.exceptions.invitation_exceptions import InvitationNotFoundError, InvitationExpiredError,InvitationAlreadyProcessedError



class VerifyInvitation:

    def __init__(self, token_hash_provider, invitation_repo):
        self.token_hash_provider = token_hash_provider
        self.invitation_repo = invitation_repo

    def execute(self, raw_token):

        hashed_token = self.token_hash_provider.hash_token(raw_token)

        invitation = self.invitation_repo.get_invitation_details(
            hashed_token
        )

        if invitation is None:
            raise InvitationNotFoundError("Invalid invitation token")

        if invitation.status != InvitationStatus.PENDING:
            raise InvitationAlreadyProcessedError(
                "Invitation is no longer pending"
            )

        if invitation.expires_at <= timezone.now():
            raise InvitationExpiredError("Invitation has expired")

        return invitation
