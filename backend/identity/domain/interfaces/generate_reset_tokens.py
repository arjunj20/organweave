from abc import ABC, abstractmethod

class GenerateResetTokens(ABC):

    @abstractmethod
    def generate_reset_token(self):
        pass
