
from django.urls import path

from .views import (
    ContactEnquiryCreateView,
    ProjectQuoteCreateView,
    InternshipApplicationCreateView,
    LoopXAIChatView,
    contact_diagnostic,
)

urlpatterns = [
    path(
        "contact/",
        ContactEnquiryCreateView.as_view(),
        name="contact-enquiry",
    ),
    path(
        "quotes/",
        ProjectQuoteCreateView.as_view(),
        name="project-quote-create",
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
    path(
        "contact-diagnostic/",
        contact_diagnostic,
        name="contact-diagnostic",
    ),
]
