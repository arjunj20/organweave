class ListHospitals:

    def __init__(self, hospital_repository):
        self.hospital_repository = hospital_repository

    def execute(self):
        return self.hospital_repository.get_all()