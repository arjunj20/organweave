from abc import ABC, abstractmethod
from uuid import UUID

from identity.domain.entities.user import User

class TokenProvider(ABC):

    @abstractmethod
    def generate_tokens(self, user_id: UUID):
        pass
    @abstractmethod
    def refresh_access_token(self, refresh_token: str):
        pass
    @abstractmethod
    def blacklist_refresh_token(self, refresh_token: str):
        pass
    
    
