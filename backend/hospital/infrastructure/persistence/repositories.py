
from django.db import transaction
from django.contrib.gis.geos import Point

from hospital.models import (
    Hospital as DjangoHospital,
    HospitalLocation as DjangoHospitalLocation,
    HospitalContactInfo as DjangoHospitalContactInfo,
    HospitalContactPerson as DjangoHospitalContactPerson,
    UserHospital
)

from hospital.domain.interfaces.hospital_repository import HospitalRepository


class DjangoHospitalRepository(HospitalRepository):

    @transaction.atomic
    def register_hospital(self, hospital, location, contact_info, contact_person):

        django_hospital = DjangoHospital.objects.create(
            id=hospital.id,
            hospital_code=hospital.hospital_code,
            official_name=hospital.official_name,
            registration_id=hospital.registration_id,
            status=hospital.status,
        )

        DjangoHospitalLocation.objects.create(
            id=location.id,
            hospital=django_hospital,
            country=location.country,
            state=location.state,
            district=location.district,
            city=location.city,
            postal_code=location.postal_code,
            address_line_1=location.address_line_1,
            address_line_2=location.address_line_2,
            location=Point(
                float(location.longitude),
                float(location.latitude),
                srid=4326
            ),
        )

        DjangoHospitalContactInfo.objects.create(
            id=contact_info.id,
            hospital=django_hospital,
            official_email=contact_info.official_email,
            official_phone=contact_info.official_phone,
        )

        if contact_person is not None:
            DjangoHospitalContactPerson.objects.create(
                id=contact_person.id,
                hospital=django_hospital,
                full_name=contact_person.full_name,
                designation=contact_person.designation,
                email=contact_person.email,
                phone=contact_person.phone,
            )

        return hospital

    def get_all(self):
        return DjangoHospital.objects.all().order_by("-created_at")

    def update_status(self, hospital_id, new_status):

        hospital = DjangoHospital.objects.filter(id=hospital_id).first()

        if hospital is None:
            return None

        hospital.status = new_status
        hospital.save()

        return hospital
    
    def get_by_id(self, hospital_id):
        return (
            DjangoHospital.objects.select_related("location","contact_info","contact_person",).filter(id=hospital_id).first()
        )
