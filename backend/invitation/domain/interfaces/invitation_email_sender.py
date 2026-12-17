from abc import ABC, abstractmethod


class InvitationEmailSender(ABC):

    @abstractmethod
    def send_invitation_email(self, email: str, invitation_url: str):
        pass