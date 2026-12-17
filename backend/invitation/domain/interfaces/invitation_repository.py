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
    def mark_as_accepted(self, invitation_id):
        pass