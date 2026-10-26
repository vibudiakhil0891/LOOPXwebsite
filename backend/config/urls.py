
from django.urls import include, path
from applications.admin_site import loopx_admin_site

urlpatterns = [
    path("admin/", loopx_admin_site.urls),
    path("api/", include("applications.urls")),
]
