from abc import ABC, abstractmethod

class PasswordVerifier(ABC):
    @abstractmethod
    def verify(self, raw_password: str, password_hash: str):
        pass
    