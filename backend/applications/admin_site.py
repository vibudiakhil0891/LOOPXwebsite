
from django.contrib.admin import AdminSite
from django.db.models import Q
from django.utils import timezone
from django.template.response import TemplateResponse

from .models import (
    ContactEnquiry,
    ProjectQuote,
    InternshipApplication,
)


class LoopXAdminSite(AdminSite):
    site_header = "LoopX Technologies"
    site_title = "LoopX Admin"
    index_title = "Business Overview"

    # Custom LoopX dashboard templates
    index_template = "admin/loopx_index.html"
    app_index_template = "admin/loopx_app_index.html"

    # Custom premium logout page
    logout_template = "admin/logged_out.html"

    def login(self, request, extra_context=None):
        """
        After login, open the main LoopX dashboard
        instead of the Applications page.
        """
        if request.method == "POST":
            request.POST = request.POST.copy()
            request.POST["next"] = "/admin/"
        else:
            request.GET = request.GET.copy()
            request.GET["next"] = "/admin/"

        return super().login(request, extra_context)

    def logout(self, request, extra_context=None):
        """Log out and render the custom LoopX logout page."""
        from django.contrib.auth import logout as auth_logout

        auth_logout(request)

        context = {
            **self.each_context(request),
            "title": "Logged out",
            "subtitle": None,
            "has_permission": False,
            "bodyclass": "logout",
            **(extra_context or {}),
        }

        request.current_app = self.name

        return TemplateResponse(
            request,
            self.logout_template,
            context,
        )

    def index(self, request, extra_context=None):
        """Build the LoopX business dashboard."""
        context = dict(extra_context or {})
        today = timezone.localdate()

        # Check permissions before querying dashboard information.
        contact_admin = self._registry.get(ContactEnquiry)
        quote_admin = self._registry.get(ProjectQuote)
        internship_admin = self._registry.get(
            InternshipApplication
        )

        can_view_contacts = bool(
            contact_admin
            and contact_admin.has_view_permission(request)
        )
        can_view_quotes = bool(
            quote_admin
            and quote_admin.has_view_permission(request)
        )
        can_view_internships = bool(
            internship_admin
            and internship_admin.has_view_permission(request)
        )

        # Query only records the user is allowed to view.
        contacts = (
            contact_admin.get_queryset(request)
            if can_view_contacts
            else ContactEnquiry.objects.none()
        )

        quotes = (
            quote_admin.get_queryset(request)
            if can_view_quotes
            else ProjectQuote.objects.none()
        )

        internships = (
            internship_admin.get_queryset(request)
            if can_view_internships
            else InternshipApplication.objects.none()
        )

        # Total records
        contact_count = contacts.count()
        quote_count = quotes.count()
        internship_count = internships.count()

        # Today's submissions
        today_contacts = contacts.filter(
            created_at__date=today
        ).count()

        today_quotes = quotes.filter(
            created_at__date=today
        ).count()

        today_internships = internships.filter(
            created_at__date=today
        ).count()

        # Pending counts
        pending_contacts = contacts.filter(
            status__in=[
                "new",
                "pending",
                "submitted",
                "in_progress",
            ]
        ).count()

        pending_quotes = quotes.filter(
            status__in=[
                "new",
                "pending",
                "submitted",
                "reviewing",
                "in_progress",
            ]
        ).count()

        pending_internships = internships.filter(
            status__in=[
                "new",
                "pending",
                "submitted",
                "reviewing",
                "in_progress",
            ]
        ).count()

        # Recent submissions
        recent_contacts = list(
            contacts.order_by("-created_at")[:5]
        )

        recent_quotes = list(
            quotes.order_by("-created_at")[:5]
        )

        recent_internships = list(
            internships.order_by("-created_at")[:5]
        )

        # Combine recent submissions into an activity feed.
        recent_activity = []

        for item in recent_contacts:
            recent_activity.append({
                "type": "Contact enquiry",
                "name": getattr(item, "name", "Unknown"),
                "email": getattr(item, "email", ""),
                "status": getattr(item, "status", ""),
                "created_at": item.created_at,
                "admin_url": (
                    f"/admin/applications/contactenquiry/"
                    f"{item.pk}/change/"
                ),
            })

        for item in recent_quotes:
            recent_activity.append({
                "type": "Project request",
                "name": getattr(
                    item, "full_name", "Unknown"
                ),
                "email": getattr(item, "email", ""),
                "status": getattr(item, "status", ""),
                "created_at": item.created_at,
                "admin_url": (
                    f"/admin/applications/projectquote/"
                    f"{item.pk}/change/"
                ),
            })

        for item in recent_internships:
            recent_activity.append({
                "type": "Internship application",
                "name": getattr(
                    item, "full_name", "Unknown"
                ),
                "email": getattr(item, "email", ""),
                "status": getattr(item, "status", ""),
                "created_at": item.created_at,
                "admin_url": (
                    f"/admin/applications/"
                    f"internshipapplication/"
                    f"{item.pk}/change/"
                ),
            })

        recent_activity.sort(
            key=lambda item: item["created_at"],
            reverse=True,
        )

        # Dashboard context
        context.update({
            "can_view_contacts": can_view_contacts,
            "can_view_quotes": can_view_quotes,
            "can_view_internships": can_view_internships,

            "contact_count": contact_count,
            "quote_count": quote_count,
            "project_quote_count": quote_count,
            "internship_count": internship_count,

            "total_records": (
                contact_count
                + quote_count
                + internship_count
            ),

            "today_contacts": today_contacts,
            "today_quotes": today_quotes,
            "today_internships": today_internships,

            "pending_contacts": pending_contacts,
            "pending_quotes": pending_quotes,
            "pending_internships": pending_internships,

            "recent_contacts": recent_contacts,
            "recent_quotes": recent_quotes,
            "recent_internships": recent_internships,
            "recent_activity": recent_activity[:10],

            "dashboard_date": today,
        })

        return super().index(request, context)


loopx_admin_site = LoopXAdminSite(name="admin")
