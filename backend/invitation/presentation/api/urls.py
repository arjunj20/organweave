from django.urls import path
from invitation.presentation.api.views import InvitationCreateView, InvitationVerifyView, InvitationManagementView, InvitationResendView, InvitationRevokeView, AdminCoordinatorDetailView, AdminCoordinatorStatusView, AdminCoordinatorListView, CoordinatorStaffDetailView, CoordinatorStaffListView, CoordinatorStaffStatusView

urlpatterns = [
    path("create/",InvitationCreateView.as_view(),name="invitation-create"),
     path("verify-invitation/",InvitationVerifyView.as_view(),name="verify-invitation"),
      path("management/",InvitationManagementView.as_view(),name="invitation-management"),
    path( "<uuid:invitation_id>/resend/",InvitationResendView.as_view(),name="invitation-resend"),
    path("<uuid:invitation_id>/revoke/",InvitationRevokeView.as_view(),name="invitation-revoke"),
     path( "coordinators/",AdminCoordinatorListView.as_view(), name="admin-coordinator-list" ),
    path( "coordinators/<uuid:coordinator_id>/", AdminCoordinatorDetailView.as_view(), name="admin-coordinator-detail"),
    path(
        "coordinators/<uuid:coordinator_id>/status/",
        AdminCoordinatorStatusView.as_view(),
        name="admin-coordinator-status"
    ),


path(
    "staffs/",
    CoordinatorStaffListView.as_view(),
    name="coordinator-staff-list"
),
path(
    "staffs/<uuid:staff_id>/",
    CoordinatorStaffDetailView.as_view(),
    name="coordinator-staff-detail"
),
path(
    "staffs/<uuid:staff_id>/status/",
    CoordinatorStaffStatusView.as_view(),
    name="coordinator-staff-status"
),

]