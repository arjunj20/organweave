from dataclasses import dataclass

@dataclass
class RegisterInvitedUserDTO:
    token: str
    first_name: str
    last_name: str
    phone: str
    password: str