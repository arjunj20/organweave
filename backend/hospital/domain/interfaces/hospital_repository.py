from abc import ABC, abstractmethod

from hospital.domain.entities.hospital import Hospital
from hospital.domain.entities.hospital_location import HospitalLocation
from hospital.domain.entities.hospital_contact_info import HospitalContactInfo
from hospital.domain.entities.hospital_contact_person import HospitalContactPerson


class HospitalRepository(ABC):

    @abstractmethod
    def register_hospital(
        self,
        hospital: Hospital,
        location: HospitalLocation,
        contact_info: HospitalContactInfo,
        contact_person: HospitalContactPerson | None,
    ):
        pass

    @abstractmethod
    def get_all(self):
        pass

    @abstractmethod
    def update_status(self, hospital_id, new_status):
        pass

    @abstractmethod
    def get_by_id(self, hospital_id):
        pass

    @abstractmethod
    def update_hospital(
        self, hospital_id, hospital:Hospital, location:HospitalLocation, contact_info:HospitalContactInfo, contact_person: HospitalContactPerson | None
    ):
        pass
