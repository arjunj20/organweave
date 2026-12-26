from dataclasses import dataclass

from hospital.application.dto.register_hospital_dto import HospitalLocationDTO, HospitalContactInfoDTO, HospitalContactPersonDTO



@dataclass
class UpdateHospitalDTO:
    hospital_id: str
    official_name: str
    registration_id: str
    status: str
    location: HospitalLocationDTO
    contact_info: HospitalContactInfoDTO
    contact_person: HospitalContactPersonDTO | None