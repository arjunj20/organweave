class UpdateHospitalStatus:

    def __init__(self, hospital_repository):
        self.hospital_repository = hospital_repository

    def execute(self, hospital_id, new_status):

        return self.hospital_repository.update_status(
            hospital_id=hospital_id,
            new_status=new_status
        )