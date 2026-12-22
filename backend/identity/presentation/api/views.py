from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status
from django.conf import settings
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect, ensure_csrf_cookie
from datetime import timedelta



from identity.presentation.api.serializers import LoginSerializer, GetUserSerializer, RefreshAccessSerializer, LogoutSerializer, ForgotPasswordSerializer, ResetPasswordSerializer, RegisterInvitedUserSerializer
from identity.application.dto.login_dto import LoginDto
from identity.application.use_cases.login_user import LoginUser
from identity.application.use_cases.forgot_password import ForgotPassword
from identity.application.use_cases.get_user import GetUser
from identity.infrastructure.persistence.repositories import DjangoUserRepository
from identity.infrastructure.authentication.password_verifier import DjangoPasswordVerifier
from identity.infrastructure.authentication.jwt_provider import DjangoTokenProvider
from identity.application.use_cases.refresh_access_token import RefreshAccessToken
from identity.application.exception import InvalidRefreshTokenError
from identity.application.use_cases.logout_user import LogoutUser
from identity.infrastructure.authentication.reset_token_provider import DjangoResetToken
from identity.infrastructure.authentication.token_hash_provider import DjangoTokenHash
from identity.infrastructure.authentication.reset_token_repo import DjangoResetTokenRepository
from identity.infrastructure.authentication.send_email import DjangoEmailSender
from identity.application.use_cases.reset_password import ResetPassword


from identity.application.dto.register_invited_user_dto import RegisterInvitedUserDTO
from identity.application.use_cases.register_invited_user import RegisterInvitedUser
from identity.infrastructure.persistence.repositories import DjangoUserRepository

from hospital.infrastructure.persistence.django_user_hospital_repository import DjangoUserHospitalRepository

from invitation.infrastructure.persistence.invitation_repo_impl import DjangoInvitationRepository

from invitation.application.use_cases.verify_invitation import  VerifyInvitation
from invitation.infrastructure.security.invitation_token_hash import DjangoInvitationTokenHash
from invitation.infrastructure.persistence.invitation_repo_impl import DjangoInvitationRepository




def set_refresh_cookie(response, refresh_token):
    lifetime = settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"]

    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        max_age=int(lifetime.total_seconds()),
        httponly=True,
        secure=not settings.DEBUG,
        samesite="Lax",
        path="/api/identity/",
    )

    return response


def clear_refresh_cookie(response):
    response.delete_cookie(
        key="refresh_token",
        path="/api/identity/",
        samesite="Lax",
    )

    return response


class CsrfCookieView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    @method_decorator(ensure_csrf_cookie)
    def get(self, request):
        return Response(
            {"message": "CSRF cookie set"},
            status=status.HTTP_200_OK
        )



class LoginView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    @method_decorator(csrf_protect)
    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        login_dto = LoginDto(
            email=serializer.validated_data["email"],
            password=serializer.validated_data["password"]
        )

        try:
            result = LoginUser(
                user_repository=DjangoUserRepository(),
                password_verifier=DjangoPasswordVerifier(),
                token_provider=DjangoTokenProvider()
            ).execute(login_dto)

        except ValueError as error:
            return Response(
                {"detail": str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = result["user"]
        tokens = result["tokens"]

        response = Response(
            {
                "message": "Login Successful",
                "user": {
                    "id": str(user.id),
                    "email": user.email,
                    "first_name": user.first_name,
                    "last_name": user.last_name,
                    "role_name": user.role_name
                },
                "tokens": {
                    "access": tokens["access"]
                }
            },
            status=status.HTTP_200_OK
        )

        return set_refresh_cookie(response, tokens["refresh"])






# class LoginView(APIView):

#     permission_classes = [AllowAny]

#     def post(self, request):

#         data = request.data
#         serializer = LoginSerializer(data=data)

#         if serializer.is_valid():

#             email = serializer.validated_data["email"]
#             password = serializer.validated_data["password"]

#             login_dto = LoginDto(email= email, password= password)

#             user_repository = DjangoUserRepository()
#             Password_verifier = DjangoPasswordVerifier()
#             token_provider = DjangoTokenProvider()

#             r =  LoginUser(
#                 user_repository=user_repository,
#                 password_verifier=Password_verifier,
#                 token_provider=token_provider
#             )
#             result = r.execute(login_dto)

#             user = result["user"]

#             return Response(
#                 {
#                     "message": "Login Successful",
#                     "user": {
#                         "id": str(user.id),
#                         "email": user.email,

#                         "first_name": user.first_name,
#                         "last_name": user.last_name,
#                                             "role_name": user.role_name
#                     },
#                     "tokens": result["tokens"]
#                 },
#                 status=status.HTTP_200_OK
#             )
#         else:

#             return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class CurrentUserView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, req):

        user_id = req.user.id

        user_repository = DjangoUserRepository()
        get_user = GetUser(user_repository=user_repository)

        try:


            user = get_user.execute(user_id=user_id)
        except ValueError as exc:

            return Response(
                {
                    "detail": str(exc)
                }, status=status.HTTP_404_NOT_FOUND
            )

        serializer = GetUserSerializer(user)

        return Response(serializer.data, status=status.HTTP_200_OK)

# class RefreshAccessTokenView(APIView):

#     permission_classes = [AllowAny]

#     def post(self, request):

#         serializer = RefreshAccessSerializer(data=request.data)

#         if serializer.is_valid():

#             token_provider = DjangoTokenProvider()

#             refresh_access_token = RefreshAccessToken(
#                 token_provider=token_provider
#             )

#             try:
#                 result = refresh_access_token.execute(
#                     refresh_token=serializer.validated_data["refresh"]
#                 )

#                 return Response(
#                     result,
#                     status=status.HTTP_200_OK
#                 )

#             except InvalidRefreshTokenError as exc:
#                 return Response(
#                     {"detail": str(exc)},
#                     status=status.HTTP_401_UNAUTHORIZED
#                 )

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )


class RefreshAccessTokenView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    @method_decorator(csrf_protect)
    def post(self, request):

        refresh_token = request.COOKIES.get("refresh_token")

        if not refresh_token:
            return Response(
                {"detail": "Refresh token not found"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        refresh_access_token = RefreshAccessToken(
            token_provider=DjangoTokenProvider()
        )

        try:
            result = refresh_access_token.execute(
                refresh_token=refresh_token
            )

            return Response(
                result,
                status=status.HTTP_200_OK
            )

        except InvalidRefreshTokenError as exc:
            response = Response(
                {"detail": str(exc)},
                status=status.HTTP_401_UNAUTHORIZED
            )

            return clear_refresh_cookie(response)






# class LogoutView(APIView):
#     permission_classes = [AllowAny]

#     def post(self, request):

#         data = request.data
#         serializer = LogoutSerializer(data=data)

#         if serializer.is_valid():
#             token_provider = DjangoTokenProvider()
#             logout_user = LogoutUser(token_provider=token_provider)            
#             try:
#                 result = logout_user.execute(
#                     refresh_token=serializer.validated_data["refresh"]
#                 )

#                 return Response(
#                     result,
#                     status=status.HTTP_200_OK
#                 )

#             except InvalidRefreshTokenError as exc:
#                 return Response(
#                     {"detail": str(exc)},
#                     status=status.HTTP_401_UNAUTHORIZED
#                 )
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    @method_decorator(csrf_protect)
    def post(self, request):

        refresh_token = request.COOKIES.get("refresh_token")

        if not refresh_token:
            response = Response(
                {"message": "Logged out successfully"},
                status=status.HTTP_200_OK
            )
            return clear_refresh_cookie(response)

        logout_user = LogoutUser(
            token_provider=DjangoTokenProvider()
        )

        try:
            result = logout_user.execute(
                refresh_token=refresh_token
            )

            response = Response(
                result,
                status=status.HTTP_200_OK
            )

            return clear_refresh_cookie(response)

        except InvalidRefreshTokenError as exc:
            response = Response(
                {"detail": str(exc)},
                status=status.HTTP_401_UNAUTHORIZED
            )

            return clear_refresh_cookie(response)




class ForgotPasswordView(APIView):

    permission_classes=[AllowAny]

    def post(self, request):

        data = request.data

        serializer = ForgotPasswordSerializer(data=data)

        if serializer.is_valid():
            user_repository = DjangoUserRepository()
            token = DjangoResetToken()
            token_hasher = DjangoTokenHash()
            reset_token_repository = DjangoResetTokenRepository()
            send_email = DjangoEmailSender()

            result = ForgotPassword(
                user_repository=user_repository, 
                generate_reset_token=token, 
                token_hasher=token_hasher, 
                reset_token_repository=reset_token_repository,
                email_sender=send_email,
                frontend_url= settings.FRONTEND_URL

                )

            result.execute(
                email=serializer.validated_data["email"]
            )
            return Response(
                    {
                        "message": "If an eligible account exists, password reset instructions will be sent."
                    },
                    status=status.HTTP_200_OK
            )
        return Response(
            serializer.errors, status=status.HTTP_400_BAD_REQUEST
        )

class ResetPasswordView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = ResetPasswordSerializer(data=request.data)

        if serializer.is_valid():
            token_hasher = DjangoTokenHash()
            reset_token_repository = DjangoResetTokenRepository()
            reset_password = ResetPassword(token_hasher=token_hasher, reset_token_repository=reset_token_repository)

            try:
                reset_password.execute(token=serializer.validated_data["token"], new_password=serializer.validated_data["new_password"])

                
                return Response(
                    {"message": "the password changed successfully"},
                        status=status.HTTP_200_OK
                    )
            except ValueError as exc:
                return Response(
                    {"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST
                )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class RegisterInvitedUserView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = RegisterInvitedUserSerializer(data=request.data)

        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        register_dto = RegisterInvitedUserDTO(
            token=data["token"],
            first_name=data["first_name"],
            last_name=data["last_name"],
            phone=data["phone"],
            password=data["password"]
        )
        user_repository = DjangoUserRepository()
        user_hospital_repository = DjangoUserHospitalRepository()
        invitation_repository = DjangoInvitationRepository()

        token_hash_provider = DjangoInvitationTokenHash()
        invitation_verify_use_case = VerifyInvitation(
            token_hash_provider=token_hash_provider,
            invitation_repo=invitation_repository
        )

        use_case = RegisterInvitedUser(
            user_repository=user_repository,
            user_hospital_repository=user_hospital_repository,
            invitation_repository=invitation_repository,
            invitation_verify_use_case=invitation_verify_use_case
        )

        try:
            user = use_case.execute(register_dto)

            return Response(
                {
                    "message": "Registration completed successfully.",
                    "user": {
                        "id": str(user.id),
                        "email": user.email,
                        "first_name": user.first_name,
                        "last_name": user.last_name,
                        "role_name": user.role_name
                    }
                },
                status=status.HTTP_201_CREATED
            )

        except Exception as error:
            return Response(
                {"error": str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )




        



        



    
