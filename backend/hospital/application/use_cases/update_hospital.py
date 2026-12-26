
from uuid import uuid4
from django.utils import timezone

from hospital.domain.entities.hospital import Hospital
from hospital.domain.entities.hospital_location import HospitalLocation
from hospital.domain.entities.hospital_contact_info import HospitalContactInfo
from hospital.domain.entities.hospital_contact_person import HospitalContactPerson


class UpdateHospital:

    def __init__(self, hospital_repo):
        self.hospital_repo = hospital_repo

    def execute(self, dto):

        current_time = timezone.now()

        hospital = Hospital(
            id=dto.hospital_id,
            hospital_code=None,
            official_name=dto.official_name,
            registration_id=dto.registration_id,
            status=dto.status,
            created_at=current_time,
            updated_at=current_time
        )

        location = HospitalLocation(
            id=uuid4(),
            hospital_id=dto.hospital_id,
            country=dto.location.country,
            state=dto.location.state,
            district=dto.location.district,
            city=dto.location.city,
            postal_code=dto.location.postal_code,
            address_line_1=dto.location.address_line_1,
            address_line_2=dto.location.address_line_2,
            latitude=dto.location.latitude,
            longitude=dto.location.longitude
        )

        contact_info = HospitalContactInfo(
            id=uuid4(),
            hospital_id=dto.hospital_id,
            official_email=dto.contact_info.official_email,
            official_phone=dto.contact_info.official_phone,
            updated_at=current_time
        )

        contact_person = None

        if dto.contact_person is not None:
            contact_person = HospitalContactPerson(
                id=uuid4(),
                hospital_id=dto.hospital_id,
                full_name=dto.contact_person.full_name,
                designation=dto.contact_person.designation,
                email=dto.contact_person.email,
                phone=dto.contact_person.phone,
                created_at=current_time
            )

        updated_hospital = self.hospital_repo.update_hospital(
            hospital_id=dto.hospital_id,
            hospital=hospital,
            location=location,
            contact_info=contact_info,
            contact_person=contact_person
        )

        return updated_hospital
