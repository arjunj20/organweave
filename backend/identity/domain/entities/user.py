from dataclasses import dataclass
from uuid import UUID
from datetime import datetime

@dataclass
class User:
    id: UUID
    email: str
    first_name: str
    last_name: str
    phone: str
    email_verified: bool
    role_name: str
    is_active: bool
    created_at: datetime
    updated_at: datetime
    
