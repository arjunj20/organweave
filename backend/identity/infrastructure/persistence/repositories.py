
from identity.domain.interfaces.userrepository import UserRepository
from identity.domain.entities.user import User as UserEntity
from identity.models import User as DjangoUser

from identity.domain.entities.user_credentials import UserCredentials

class DjangoUserRepository(UserRepository):

    def get_by_id(self, id):
        user =  DjangoUser.objects.filter(id=id).first()

        if user is None:
            return None

        return self.to_entity(user)

    def get_by_email(self, email):
        user = DjangoUser.objects.filter(email__iexact=email).first()

        if user is None:
            return None
        return self.to_entity(user)
    
    def get_credentials_by_email(self, email):

        user = DjangoUser.objects.filter(email__iexact=email).first()
        if user is None:
            return None
        
        return UserCredentials(user= self.to_entity(user), password_hash= user.password)

    def create(self, user, password):
        user_obj = DjangoUser.objects.create_user(
            email=user.email,
            password=password,
            first_name=user.first_name,
            last_name=user.last_name,
            phone=user.phone,
            role_name=user.role_name,
            is_active=user.is_active,
            email_verified=user.email_verified
        )

        return self.to_entity(user_obj)
    
    @staticmethod
    def to_entity(user):
        return UserEntity(

            id=user.id,
            email=user.email,
            first_name=user.first_name,
            last_name=user.last_name,
            phone=user.phone,
            role_name=user.role_name,
            is_active=user.is_active,
            email_verified=user.email_verified,
            created_at=user.created_at,
            updated_at=user.updated_at,

        )
    def has_active_hospital(self, user_id):

        return DjangoUser.objects.filter(
            id=user_id,
            hospital_memberships__hospital__status="ACTIVE"
        ).exists()