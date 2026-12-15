from dataclasses import dataclass
from uuid import UUID
from datetime import datetime


@dataclass
class HospitalContactPerson:
    id: UUID
    hospital_id: UUID
    full_name: str
    designation: str
    email: str
    phone: str
    created_at: datetime