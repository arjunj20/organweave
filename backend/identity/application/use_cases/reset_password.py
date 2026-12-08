class ResetPassword:

    def __init__(
        self,
        token_hasher,
        reset_token_repository
    ):
        self.token_hasher = token_hasher
        self.reset_token_repository = reset_token_repository

    def execute(self, token: str, new_password: str):

        hashed_token = self.token_hasher.hash_token(token)
        self.reset_token_repository.reset_password(
            token_hash=hashed_token,
            raw_password=new_password
        )

        return True