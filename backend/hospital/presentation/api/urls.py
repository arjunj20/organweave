
from django.urls import path

from .views import RegisterHospitalView


urlpatterns = [
    path("register/",RegisterHospitalView.as_view(), name="register-hospital"),
]
