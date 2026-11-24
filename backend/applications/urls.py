
from django.urls import path

from .views import (
    ContactEnquiryCreateView,
    InternshipApplicationCreateView,
    LoopXAIChatView,
)

urlpatterns = [
    path(
        "contact/",
        ContactEnquiryCreateView.as_view(),
        name="contact-enquiry",
    ),
    path(
        "internship-applications/",
        InternshipApplicationCreateView.as_view(),
        name="internship-application-create",
    ),
    path(
        "ai/chat/",
        LoopXAIChatView.as_view(),
        name="loopx-ai-chat",
    ),
]
