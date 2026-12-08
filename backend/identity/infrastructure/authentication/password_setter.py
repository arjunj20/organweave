from identity.domain.interfaces.password_manager import PasswordManager
from identity.models import User

class DjangoPasswordManager(PasswordManager):

    def set_password(self, user_id, raw_password):
        user = User.objects.filter(id=user_id).first()

        if user is None:
            return None
        user.set_password(raw_password)
        user.save(update_fields=["password"])
        return True
        
