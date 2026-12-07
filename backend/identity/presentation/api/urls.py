from django.urls import path
from identity.presentation.api.views import LoginView, CurrentUserView, RefreshAccessTokenView, LogoutView

urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("me/", CurrentUserView.as_view(), name="current-user"),
     path("refresh/", RefreshAccessTokenView.as_view(), name="refresh-token"),
     path("logout/", LogoutView.as_view(), name="logout"),
]