from identity.domain.interfaces.token_hash import TokenHash
import hashlib

class DjangoTokenHash(TokenHash):
    def hash_token(self, token):
        hashed_token = hashlib.sha256(
            token.encode()
        ).hexdigest()

        return hashed_token