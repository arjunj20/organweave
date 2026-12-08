from abc import ABC, abstractmethod

class PasswordManager(ABC):

    @abstractmethod
    def set_password(self, user_id, raw_password):
        pass