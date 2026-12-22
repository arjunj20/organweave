class GetHospital:

    def __init__(self, hospital_repository):
        self.hospital_repository = hospital_repository

    def execute(self, hospital_id):
        return self.hospital_repository.get_by_id(hospital_id)