from dataclasses import dataclass
from uuid import UUID
from datetime import datetime
@dataclass
class ResetToken:
    id: UUID
    user_id: UUID
    token_hash: str
    expires_at: datetime
    is_used: bool
    created_at: datetime
