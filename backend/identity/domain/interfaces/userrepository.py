from abc import ABC, abstractmethod
from uuid import UUID
from identity.models import User
from identity.domain.entities.user import User as UserEntiy


class UserRepository(ABC):
    @abstractmethod
    def get_by_id(self, id: UUID) -> User | None:
        pass
    @abstractmethod
    def get_by_email(self, email: str) -> User | None:
        pass

    @abstractmethod
    def get_credentials_by_email(self, email: str):
        pass

    @abstractmethod
    def create(self, user: UserEntiy, password: str):
        pass
    @abstractmethod
    def has_active_hospital(self, user_id):
        pass