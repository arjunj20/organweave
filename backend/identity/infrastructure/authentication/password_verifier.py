from identity.domain.interfaces.password_verifier import PasswordVerifier
from django.contrib.auth.hashers import check_password

class DjangoPasswordVerifier(PasswordVerifier):
    def verify(self, raw_password: str, password_hash: str):
        return check_password(raw_password, password_hash)

