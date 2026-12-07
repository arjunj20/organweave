class RefreshAccessToken:
    def __init__(self, token_provider):
        self.token_provider = token_provider

    def execute(self, refresh_token: str):
        return self.token_provider.refresh_access_token(refresh_token)
        