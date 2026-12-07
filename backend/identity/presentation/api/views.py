from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status



from identity.presentation.api.serializers import LoginSerializer, GetUserSerializer, RefreshAccessSerializer, LogoutSerializer
from identity.application.dto.login_dto import LoginDto
from identity.application.use_cases.login_user import LoginUser
from identity.application.use_cases.get_user import GetUser
from identity.infrastructure.persistence.repositories import DjangoUserRepository
from identity.infrastructure.authentication.password_verifier import DjangoPasswordVerifier
from identity.infrastructure.authentication.jwt_provider import DjangoTokenProvider
from identity.application.use_cases.refresh_access_token import RefreshAccessToken
from identity.application.exception import InvalidRefreshTokenError
from identity.application.use_cases.logout_user import LogoutUser

class LoginView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        data = request.data
        serializer = LoginSerializer(data=data)

        if serializer.is_valid():

            email = serializer.validated_data["email"]
            password = serializer.validated_data["password"]

            login_dto = LoginDto(email= email, password= password)

            user_repository = DjangoUserRepository()
            Password_verifier = DjangoPasswordVerifier()
            token_provider = DjangoTokenProvider()

            r =  LoginUser(
                user_repository=user_repository,
                password_verifier=Password_verifier,
                token_provider=token_provider
            )
            result = r.execute(login_dto)

            user = result["user"]

            return Response(
                {
                    "message": "Login Successful",
                    "user": {
                        "id": str(user.id),
                        "email": user.email,

                        "first_name": user.first_name,
                        "last_name": user.last_name,
                                            "role_name": user.role_name
                    },
                    "tokens": result["tokens"]
                },
                status=status.HTTP_200_OK
            )
        else:

            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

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

class RefreshAccessTokenView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = RefreshAccessSerializer(data=request.data)

        if serializer.is_valid():

            token_provider = DjangoTokenProvider()

            refresh_access_token = RefreshAccessToken(
                token_provider=token_provider
            )

            try:
                result = refresh_access_token.execute(
                    refresh_token=serializer.validated_data["refresh"]
                )

                return Response(
                    result,
                    status=status.HTTP_200_OK
                )

            except InvalidRefreshTokenError as exc:
                return Response(
                    {"detail": str(exc)},
                    status=status.HTTP_401_UNAUTHORIZED
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class LogoutView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):

        data = request.data
        serializer = LogoutSerializer(data=data)

        if serializer.is_valid():
            token_provider = DjangoTokenProvider()
            logout_user = LogoutUser(token_provider=token_provider)            
            try:
                result = logout_user.execute(
                    refresh_token=serializer.validated_data["refresh"]
                )

                return Response(
                    result,
                    status=status.HTTP_200_OK
                )

            except InvalidRefreshTokenError as exc:
                return Response(
                    {"detail": str(exc)},
                    status=status.HTTP_401_UNAUTHORIZED
                )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)







        



        



    
