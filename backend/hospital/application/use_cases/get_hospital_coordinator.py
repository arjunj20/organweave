from django.utils import timezone

from invitation.domain.entities.invitation import InvitationStatus


class GetHospitalCoordinator:

    def __init__(
        self,
        user_hospital_repository,
        invitation_repository
    ):
        self.user_hospital_repository = user_hospital_repository
        self.invitation_repository = invitation_repository

    def execute(self, hospital_id):

        membership = self.user_hospital_repository.get_by_hospital_id(
            hospital_id
        )

        if membership is not None:
            user = membership.user

            return {
                "name": f"{user.first_name} {user.last_name}",
                "email": user.email,
                "phone": user.phone,
                "account_status": (
                    "ACTIVE" if user.is_active else "INACTIVE"
                ),
                "invitation_status": "ACCEPTED",
            }

        # Coordinator has not registered yet
        invitation = self.invitation_repository.get_latest_by_hospital_and_role(
            hospital_id,
            "transplant_coordinator"
        )

        if invitation is None:
            return None

        invitation_status = invitation.status.value

        if (
            invitation.status == InvitationStatus.PENDING
            and invitation.expires_at <= timezone.now()
        ):
            invitation_status = "EXPIRED"

        return {
            "name": None,
            "email": invitation.email,
            "phone": None,
            "account_status": "NOT_REGISTERED",
            "invitation_status": invitation_status,
        }