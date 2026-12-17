
from dataclasses import dataclass
from decimal import Decimal


@dataclass
class HospitalLocationDTO:
    country: str
    state: str
    district: str
    city: str
    postal_code: str
    address_line_1: str
    address_line_2: str
    latitude: Decimal
    longitude: Decimal


@dataclass
class HospitalContactInfoDTO:
    official_email: str
    official_phone: str


@dataclass
class HospitalContactPersonDTO:
    full_name: str
    designation: str
    email: str
    phone: str


@dataclass
class RegisterHospitalDTO:
    official_name: str
    registration_id: str
    location: HospitalLocationDTO
    contact_info: HospitalContactInfoDTO
    coordinator_email: str
    contact_person: HospitalContactPersonDTO | None = None
