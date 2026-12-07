

class GetUser:

    def __init__(self, user_repository):
        self.user_repository = user_repository
        
    def execute(self, user_id):

        user = self.user_repository.get_by_id(user_id)
        if user is None:
            raise ValueError("User not found")
        return user

