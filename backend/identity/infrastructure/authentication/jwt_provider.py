from identity.domain.interfaces.token_provider import TokenProvider
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
from identity.models import User

from identity.application.exception import InvalidRefreshTokenError

class DjangoTokenProvider(TokenProvider):
    def generate_tokens(self, user_id):

        django_user = User.objects.get(id= user_id)

        refresh = RefreshToken.for_user(django_user)
        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }
    def refresh_access_token(self, refresh_token):
        

        try:
            refresh = RefreshToken(refresh_token)

            return{
                "access": str(refresh.access_token)
            }
        except TokenError:
            raise InvalidRefreshTokenError("Refresh token is invalid or expired")
        
        
    def blacklist_refresh_token(self, refresh_token):
        try:
            refresh = RefreshToken(refresh_token)

            refresh.blacklist()

            return{
                
                "message":"Logged out successfully"
            }
        
        except TokenError:
            raise InvalidRefreshTokenError("Refresh token is invalid or expired")
            
