from django.urls import path
from identity.presentation.api.views import (
    LoginView, CurrentUserView, 
    RefreshAccessTokenView, 
    LogoutView, 
    ForgotPasswordView, 
    ResetPasswordView, 
    CsrfCookieView,
    RegisterInvitedUserView)

urlpatterns = [
    path("csrf/", CsrfCookieView.as_view(), name="csrf-cookie"),
    path("login/", LoginView.as_view(), name="login"),
    path("me/", CurrentUserView.as_view(), name="current-user"),
     path("refresh/", RefreshAccessTokenView.as_view(), name="refresh-token"),
     path("logout/", LogoutView.as_view(), name="logout"),
     path("forgot-password/", ForgotPasswordView.as_view(), name="forgot-password"),
     path("reset-password/", ResetPasswordView.as_view(), name="reset-password"),
     path("register/",RegisterInvitedUserView.as_view(), name="register-invited-user"),
     
]