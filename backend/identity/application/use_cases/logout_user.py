class LogoutUser:

    def __init__(self, token_provider):

        self.token_provider = token_provider

    def execute(self, refresh_token: str):
        return self.token_provider.blacklist_refresh_token(refresh_token)
        