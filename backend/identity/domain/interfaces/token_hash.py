from abc import ABC, abstractmethod

class TokenHash(ABC):
    @abstractmethod
    def hash_token(self, token: str):
        pass