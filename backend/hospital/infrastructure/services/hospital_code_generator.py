from django.db.models import Max

from hospital.models import Hospital
from hospital.domain.interfaces.hospital_code_generator import HospitalCodeGenerator


class DjangoHospitalCodeGenerator(HospitalCodeGenerator):

    def generate(self) -> str:

        last_code = Hospital.objects.aggregate(
            max_code=Max("hospital_code")
        )["max_code"]

        if last_code is None:
            next_number = 1
        else:
            next_number = int(last_code.split("-")[1]) + 1

        return f"HSP-{next_number:06d}"