from django.urls import path
from invitation.presentation.api.views import InvitationCreateView

urlpatterns = [
    path(
        "create/",
        InvitationCreateView.as_view(),
        name="invitation-create"
    ),
]