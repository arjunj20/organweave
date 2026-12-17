import hashlib

from invitation.domain.interfaces.invitation_token_hash_provider import TokenHash


class DjangoInvitationTokenHash(TokenHash):

    def hash_token(self, token: str) -> str:
        hashed_token = hashlib.sha256(
            token.encode()
        ).hexdigest()

        return hashed_token