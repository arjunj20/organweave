from abc import ABC, abstractmethod

class EmailSender(ABC):

    @abstractmethod
    def send_email(self, email: str, reset_url: str):
        pass