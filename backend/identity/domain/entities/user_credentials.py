from identity.domain.entities.user import User

class UserCredentials:

    def __init__(self, user: User, password_hash: str):
        self.user = user
        self.password_hash = password_hash
        