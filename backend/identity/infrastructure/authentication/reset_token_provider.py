import secrets

from identity.domain.interfaces.generate_reset_tokens import GenerateResetTokens

class DjangoResetToken(GenerateResetTokens):
    def generate_reset_token(self):
        return secrets.token_urlsafe(32)
    