from dataclasses import dataclass
from datetime import datetime
from enum import Enum
from uuid import UUID


class InvitationStatus(Enum):
    PENDING = "PENDING"
    ACCEPTED = "ACCEPTED"
    EXPIRED = "EXPIRED"
    REVOKED = "REVOKED"


@dataclass
class Invitation:

    id: UUID
    email: str
    role_name: str

    hospital_id: UUID | None 

    token_hash: str
    status: InvitationStatus

    created_at: datetime
    updated_at: datetime
    expires_at: datetime
    last_sent_at: datetime | None

    invited_by: UUID

    accepted_at: datetime | None = None
    revoked_at: datetime | None = None
    revoked_by_id: UUID | None = None
    hospital_name: str | None = None