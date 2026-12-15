
from uuid import uuid4
from datetime import datetime, timezone

from hospital.application.dto.register_hospital_dto import RegisterHospitalDTO

from hospital.domain.entities.hospital import Hospital
from hospital.domain.entities.hospital_location import HospitalLocation
from hospital.domain.entities.hospital_contact_info import HospitalContactInfo
from hospital.domain.entities.hospital_contact_person import HospitalContactPerson

from hospital.domain.interfaces.hospital_repository import HospitalRepository
from hospital.domain.interfaces.hospital_code_generator import HospitalCodeGenerator


class RegisterHospital:

    def __init__(
        self,
        hospital_repository: HospitalRepository,
        hospital_code_generator: HospitalCodeGenerator,
    ):
        self.hospital_repository = hospital_repository
        self.hospital_code_generator = hospital_code_generator

    def execute(self, dto: RegisterHospitalDTO):

        current_time = datetime.now(timezone.utc)

        hospital_id = uuid4()

        hospital = Hospital(
            id=hospital_id,
            hospital_code=self.hospital_code_generator.generate(),
            official_name=dto.official_name,
            registration_id=dto.registration_id,
            status="ACTIVE",
            created_at=current_time,
            updated_at=current_time,
        )

        location = HospitalLocation(
            id=uuid4(),
            hospital_id=hospital_id,
            country=dto.location.country,
            state=dto.location.state,
            district=dto.location.district,
            city=dto.location.city,
            postal_code=dto.location.postal_code,
            address_line_1=dto.location.address_line_1,
            address_line_2=dto.location.address_line_2,
            latitude=dto.location.latitude,
            longitude=dto.location.longitude,
        )

        contact_info = HospitalContactInfo(
            id=uuid4(),
            hospital_id=hospital_id,
            official_email=dto.contact_info.official_email,
            official_phone=dto.contact_info.official_phone,
            updated_at=current_time,
        )

        contact_person = None

        if dto.contact_person is not None:

            contact_person = HospitalContactPerson(
                id=uuid4(),
                hospital_id=hospital_id,
                full_name=dto.contact_person.full_name,
                designation=dto.contact_person.designation,
                email=dto.contact_person.email,
                phone=dto.contact_person.phone,
                created_at=current_time,
            )

        return self.hospital_repository.register_hospital(
            hospital=hospital,
            location=location,
            contact_info=contact_info,
            contact_person=contact_person,
        )
