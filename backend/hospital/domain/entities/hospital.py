from dataclasses import dataclass
from uuid import UUID
from datetime import datetime


@dataclass
class Hospital:
    id: UUID
    hospital_code: str
    official_name: str
    registration_id: str
    status: str
    created_at: datetime
    updated_at: datetime