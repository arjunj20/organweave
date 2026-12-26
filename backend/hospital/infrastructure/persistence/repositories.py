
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
    
    @transaction.atomic
    def update_hospital(self, hospital_id, hospital, location, contact_info, contact_person):
        django_hospital = DjangoHospital.objects.get(id=hospital_id)

        django_hospital.official_name = hospital.official_name
        django_hospital.registration_id = hospital.registration_id
        django_hospital.status = hospital.status
        django_hospital.save()

        django_location = DjangoHospitalLocation.objects.get(hospital=django_hospital)
        django_location.country = location.country
        django_location.state = location.state
        django_location.district = location.district
        django_location.city = location.city
        django_location.postal_code = location.postal_code
        django_location.address_line_1 = location.address_line_1
        django_location.address_line_2 = location.address_line_2

        django_location.location = Point(
            float(location.longitude),
            float(location.latitude),
            srid=4326
        )

        django_location.save()
        django_contact_info = DjangoHospitalContactInfo.objects.get(hospital=django_hospital)
        django_contact_info.official_email = contact_info.official_email
        django_contact_info.official_phone = contact_info.official_phone
        django_contact_info.save()

        django_contact_person = DjangoHospitalContactPerson.objects.filter(hospital=django_hospital).first()

        if contact_person is not None:
            if django_contact_person is not None:
                django_contact_person.full_name = contact_person.full_name
                django_contact_person.designation = contact_person.designation
                django_contact_person.email = contact_person.email
                django_contact_person.phone = contact_person.phone

                django_contact_person.save()
            else:
                DjangoHospitalContactPerson.objects.create(
                    hospital=django_hospital,
                    full_name = contact_person.full_name,
                    designation = contact_person.designation,
                    email = contact_person.email,
                    phone = contact_person.phone

                )
        else:

            if django_contact_person is not None:
                django_contact_person.delete()
                
        return django_hospital

        
