from abc import ABC, abstractmethod
from invitation.domain.entities.invitation import Invitation


class InvitationRepository(ABC):

    @abstractmethod
    def create(self, invitation: Invitation):
        pass

    @abstractmethod
    def get_invitation_details(self, token_hash):
        pass

    @abstractmethod
    def get_latest_by_hospital_and_role(self, hospital_id, role_name):
        pass

    @abstractmethod
    def mark_as_accepted(self, invitation_id):
        pass

    @abstractmethod
    def get_management_invitations(self, role_names, hospital_id=None, search="", status_filter=""):
        pass

    @abstractmethod
    def get_by_id(self, invitation_id):
        pass

    @abstractmethod
    def update_for_resend(self, invitation_id, token_hash, expires_at, last_sent_at):
        pass

    @abstractmethod
    def revoke(self, invitation_id, revoked_by_id):
        pass