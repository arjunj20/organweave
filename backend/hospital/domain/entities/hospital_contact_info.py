from dataclasses import dataclass
from uuid import UUID
from datetime import datetime


@dataclass
class HospitalContactInfo:
    id: UUID
    hospital_id: UUID
    official_email: str
    official_phone: str
    updated_at: datetime