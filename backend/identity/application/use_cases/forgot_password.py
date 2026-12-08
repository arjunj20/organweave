from datetime import datetime, timedelta, timezone
class ForgotPassword:
    def __init__(self, user_repository, generate_reset_token, token_hasher, reset_token_repository, email_sender, frontend_url):
        self.user_repository = user_repository
        self.generate_reset_token = generate_reset_token
        self.token_hasher = token_hasher
        self.reset_token_repository = reset_token_repository
        self.email_sender = email_sender
        self.frontend_url = frontend_url
    def execute(self, email: str):

        user = self.user_repository.get_by_email(email)

        if user is None:
            return

        reset_token = self.generate_reset_token.generate_reset_token()

        token_hash = self.token_hasher.hash_token(reset_token)

        expires_at = datetime.now(timezone.utc) + timedelta(minutes=15)
        
        self.reset_token_repository.save(
            user_id=user.id,
            token_hash = token_hash,
            expires_at = expires_at
        )
        reset_url = (
        f"{self.frontend_url}/reset-password"
        f"?token={reset_token}"
        )

        self.email_sender.send_email(email= user.email, reset_url=reset_url)
        
