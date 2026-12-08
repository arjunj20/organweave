from abc import ABC, abstractmethod
from uuid import UUID

class ResetTokenRepository(ABC):
    @abstractmethod
    def save(self, user_id, token_hash, expires_at):
        pass
    
    @abstractmethod
    def get_by_token_hash(self, token_hash: str):
        pass

    @abstractmethod
    def mark_as_used(self, id: UUID):
        pass

    @abstractmethod
    def reset_password(self, token_hash, raw_password):
        pass