from dataclasses import dataclass
from decimal import Decimal
from uuid import UUID


@dataclass
class HospitalLocation:
    id: UUID
    hospital_id: UUID
    country: str
    state: str
    district: str
    city: str
    postal_code: str
    address_line_1: str
    address_line_2: str
    latitude: Decimal
    longitude: Decimal