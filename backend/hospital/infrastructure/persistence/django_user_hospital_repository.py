

from hospital.models import UserHospital
from hospital.domain.interfaces.user_hospital_repository import UserHospitalRepository


class DjangoUserHospitalRepository(UserHospitalRepository):

    def create(self, user_id, hospital_id):
        membership = UserHospital.objects.create(
            user_id=user_id,
            hospital_id=hospital_id
        )
        return membership

    def get_by_user_id(self, user_id):
        return UserHospital.objects.filter(
            user_id=user_id
        ).select_related("hospital").first()

    def get_by_hospital_id(self, hospital_id):
        return UserHospital.objects.filter(
            hospital_id=hospital_id
        ).select_related("user").first()
    

