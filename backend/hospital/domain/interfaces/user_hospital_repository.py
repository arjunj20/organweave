from abc import ABC, abstractmethod
from uuid import UUID


class UserHospitalRepository(ABC):

    @abstractmethod
    def create(self, user_id: UUID, hospital_id: UUID):
        pass

    @abstractmethod
    def get_by_user_id(self, user_id: UUID):
        pass

    @abstractmethod
    def get_by_hospital_id(self, hospital_id: UUID):
        pass
