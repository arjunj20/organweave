import secrets

from invitation.domain.interfaces.invitation_token_provider import GenerateInvitationTokens


class DjangoInvitationTokenProvider(GenerateInvitationTokens):

    def generate_invitation_token(self):
        return secrets.token_urlsafe(32)