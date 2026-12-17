from django.db import transaction

from identity.domain.entities.user import User as UserEntity
from identity.application.exceptions.user_exceptions import UserAlreadyExistsError


class RegisterInvitedUser:

    def __init__(
        self,
        user_repository,
        user_hospital_repository,
        invitation_repository,
        invitation_verify_use_case
    ):
        self.user_repository = user_repository
        self.user_hospital_repository = user_hospital_repository
        self.invitation_repository = invitation_repository
        self.invitation_verify_use_case = invitation_verify_use_case

    @transaction.atomic
    def execute(self, register_dto):

        invitation = self.invitation_verify_use_case.execute(
            register_dto.token
        )
        existing_user = self.user_repository.get_by_email(
            invitation.email
        )

        if existing_user:
            raise UserAlreadyExistsError(
                "An account with this email already exists."
            )
        user_entity = UserEntity(
            id=None,
            email=invitation.email,
            first_name=register_dto.first_name,
            last_name=register_dto.last_name,
            phone=register_dto.phone,
            email_verified=True,
            role_name=invitation.role_name,
            is_active=True,
            created_at=None,
            updated_at=None
        )

        user = self.user_repository.create(
            user_entity,
            register_dto.password
        )

        if invitation.hospital_id:
            self.user_hospital_repository.create(
                user_id=user.id,
                hospital_id=invitation.hospital_id
            )

        self.invitation_repository.mark_as_accepted(
            invitation.id
        )

        return user