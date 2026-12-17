from dataclasses import dataclass
from uuid import UUID


@dataclass
class CreateInvitationDTO:

    email: str
    role_name: str

    hospital_id: UUID | None

    invited_by: UUID