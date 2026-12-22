class LoginUser:

    def __init__(self, user_repository, password_verifier, token_provider):
        self.user_repository = user_repository
        self.password_verifier = password_verifier
        self.token_provider = token_provider

    def execute(self, login_dto):

        credentials = self.user_repository.get_credentials_by_email(
            login_dto.email
        )

        if credentials is None:
            raise ValueError("Invalid email or password")

        user = credentials.user

        if not user.is_active:
            raise ValueError("Your account is inactive")

        if not user.email_verified:
            raise ValueError(
                "Please verify your email before logging in"
            )

        is_valid = self.password_verifier.verify(
            login_dto.password,
            credentials.password_hash
        )

        if not is_valid:
            raise ValueError("Invalid email or password")

        if user.role_name != "system_admin":

            if not self.user_repository.has_active_hospital(user.id):
                raise ValueError(
                    "Your hospital is inactive or no active hospital is assigned to your account."
                )

        tokens = self.token_provider.generate_tokens(user.id)

        return {
            "user": user,
            "tokens": tokens
        }