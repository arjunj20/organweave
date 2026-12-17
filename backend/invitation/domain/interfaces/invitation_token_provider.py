from abc import ABC, abstractmethod

class GenerateInvitationTokens(ABC):

    @abstractmethod
    def generate_invitation_token(self):
        pass
