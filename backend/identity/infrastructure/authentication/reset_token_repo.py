from identity.domain.interfaces.reset_token_repository import ResetTokenRepository
from identity.models import PasswordResetToken, User
from identity.domain.entities.reset_token import ResetToken
from django.db import transaction
from django.utils import timezone

class DjangoResetTokenRepository(ResetTokenRepository):
    def save(self, user_id, token_hash, expires_at):
        reset_token = PasswordResetToken.objects.create(
            user_id = user_id,
            token_hash = token_hash,
            expires_at = expires_at 
        )
        return ResetToken(
            id = reset_token.id,
            user_id = reset_token.user_id,
            token_hash= reset_token.token_hash,
            expires_at=reset_token.expires_at,
            is_used=reset_token.is_used,
            created_at=reset_token.created_at
        )

    def get_by_token_hash(self, token_hash):
        hashed_token_obj = PasswordResetToken.objects.filter(token_hash=token_hash).first()

        if hashed_token_obj is None:
            return None

        return ResetToken(
            id = hashed_token_obj.id,
            user_id= hashed_token_obj.user_id,
            token_hash=hashed_token_obj.token_hash,
            expires_at=hashed_token_obj.expires_at,
            is_used=hashed_token_obj.is_used,
            created_at=hashed_token_obj.created_at
            )
    def mark_as_used(self, id):
        token_hash = PasswordResetToken.objects.filter(id=id).first()
        token_hash.is_used = True
        token_hash.save()

    def reset_password(self, token_hash, raw_password):

        with transaction.atomic():
            reset_token = (
                PasswordResetToken.objects
                .select_for_update()
                .filter(token_hash=token_hash)
                .first()
            )
            if reset_token is None:
                raise ValueError("Invalid reset token.")

            if reset_token.is_used:
                raise ValueError("Reset token has already been used.")

            if reset_token.expires_at <= timezone.now():
                raise ValueError("Reset token has expired.")

            user = User.objects.get(id=reset_token.user_id)

            user.set_password(raw_password)
            user.save(update_fields=["password"])
            reset_token.is_used = True
            reset_token.save(update_fields=["is_used"])

    


    
        