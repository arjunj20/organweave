from django.contrib import admin
from django.urls import path, include


urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/identity/", include('identity.presentation.api.urls')),
    path("api/hospitals/", include('hospital.presentation.api.urls')),
    path("api/invitations/", include('invitation.presentation.api.urls')),
]
