
from django.urls import path

from .views import RegisterHospitalView, HospitalListView, UpdateHospitalStatusView, HospitalDetailView


urlpatterns = [
    path("register/",RegisterHospitalView.as_view(), name="register-hospital"),
    path("", HospitalListView.as_view(), name="hospital-list"),
    path("<uuid:hospital_id>/status/", UpdateHospitalStatusView.as_view(), name="hospital-update-status"),
    path("<uuid:hospital_id>/", HospitalDetailView.as_view(), name="hospital-detail"
),

]
