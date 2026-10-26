
from django.contrib import admin, messages
from django.db.models import Count
from django.utils.html import format_html

from .models import (
    ContactEnquiry,
    ProjectQuote,
    InternshipApplication,
)
from .admin_site import loopx_admin_site


LOOPX_CHANGE_LIST_TEMPLATE = "admin/applications/change_list.html"
LOOPX_CHANGE_FORM_TEMPLATE = "admin/applications/change_form.html"


def get_status_choice(model, keywords):
    """
    Find a status from the model's real declared choices.
    Never invent a database status value.
    """
    try:
        field = model._meta.get_field("status")
    except Exception:
        return None

    choices = getattr(field, "choices", None) or ()

    for value, label in choices:
        normalized = str(label).strip().lower().replace("_", " ")
        if any(word in normalized for word in keywords):
            return value

    return None


def apply_status_action(modeladmin, request, queryset, keywords, label):
    status_value = get_status_choice(modeladmin.model, keywords)

    if status_value is None:
        modeladmin.message_user(
            request,
            (
                f"No matching {label.lower()} status was found in "
                f"{modeladmin.model._meta.verbose_name} status choices. "
                "No records were changed."
            ),
            level=messages.WARNING,
        )
        return

    updated = queryset.update(status=status_value)

    modeladmin.message_user(
        request,
        f"{updated} record(s) updated to {label}.",
        level=messages.SUCCESS,
    )


@admin.action(description="Set selected records to Pending/New")
def set_pending(modeladmin, request, queryset):
    apply_status_action(
        modeladmin,
        request,
        queryset,
        ("pending", "new", "submitted"),
        "Pending",
    )


@admin.action(description="Set selected records to In Progress/Review")
def set_active(modeladmin, request, queryset):
    apply_status_action(
        modeladmin,
        request,
        queryset,
        ("in progress", "progress", "review", "processing"),
        "In Progress",
    )


@admin.action(description="Set selected records to Completed/Closed")
def set_completed(modeladmin, request, queryset):
    apply_status_action(
        modeladmin,
        request,
        queryset,
        ("completed", "complete", "resolved", "closed", "accepted", "hired"),
        "Completed",
    )


class LoopXApplicationAdminMixin:
    """
    Shared LoopX presentation, status metrics and bulk workflow actions.
    Uses the existing Django models and permissions.
    """

    change_list_template = LOOPX_CHANGE_LIST_TEMPLATE
    change_form_template = LOOPX_CHANGE_FORM_TEMPLATE

    actions = (set_pending, set_active, set_completed)

    def changelist_view(self, request, extra_context=None):
        extra_context = dict(extra_context or {})
        extra_context["lx_admin_stats"] = self.get_loopx_stats(request)
        extra_context["lx_section_name"] = (
            self.model._meta.verbose_name_plural.title()
        )

        return super().changelist_view(
            request,
            extra_context=extra_context,
        )

    def get_loopx_stats(self, request=None):
        qs = self.get_queryset(request)
        total = qs.count()

        status_counts = {
            item["status"]: item["total"]
            for item in qs.values("status").annotate(total=Count("pk"))
        }

        def matches_status(*keywords):
            matched = 0

            for status, count in status_counts.items():
                label = str(status).lower().replace("_", " ")
                if any(word in label for word in keywords):
                    matched += count

            return matched

        return {
            "total": total,
            "pending": matches_status("pending", "new", "submitted"),
            "active": matches_status(
                "progress", "review", "shortlist",
                "contacted", "processing",
            ),
            "completed": matches_status(
                "complete", "accepted", "resolved", "hired", "closed",
            ),
        }

    @admin.display(description="Status", ordering="status")
    def status_badge(self, obj):
        value = getattr(obj, "status", "")
        label = str(value or "Not set").replace("_", " ").title()
        normalized = str(value).lower().replace("_", " ")

        if any(word in normalized for word in ("complete", "resolved", "accepted", "hired", "closed")):
            background = "#123e35"
            foreground = "#65ddb0"
            border = "#286c59"
        elif any(word in normalized for word in ("progress", "review", "shortlist", "contacted", "processing")):
            background = "#142e4e"
            foreground = "#8bb8ff"
            border = "#31577f"
        elif any(word in normalized for word in ("pending", "new", "submitted")):
            background = "#453718"
            foreground = "#ffe08a"
            border = "#79602b"
        else:
            background = "#252f40"
            foreground = "#c4cfdf"
            border = "#414f65"

        return format_html(
            '<span style="display:inline-block;'
            'padding:5px 10px;border-radius:999px;'
            'background:{};color:{};border:1px solid {};'
            'font-size:11px;font-weight:700;white-space:nowrap;">'
            '{}</span>',
            background,
            foreground,
            border,
            label,
        )


@admin.register(ContactEnquiry, site=loopx_admin_site)
class ContactEnquiryAdmin(LoopXApplicationAdminMixin, admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "email",
        "interest",
        "status_badge",
        "created_at",
    )
    list_display_links = ("id", "name")
    list_filter = ("status", "interest", "created_at")
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at",)
    date_hierarchy = "created_at"
    ordering = ("-created_at",)
    list_per_page = 20

    fieldsets = (
        ("Visitor Information", {
            "fields": ("name", "email"),
        }),
        ("Enquiry Details", {
            "fields": ("interest", "message"),
        }),
        ("Follow-up Management", {
            "fields": ("status", "created_at"),
        }),
    )


@admin.register(ProjectQuote, site=loopx_admin_site)
class ProjectQuoteAdmin(LoopXApplicationAdminMixin, admin.ModelAdmin):
    list_display = (
        "reference",
        "full_name",
        "email",
        "project_type",
        "estimated_min",
        "estimated_max",
        "status_badge",
        "created_at",
    )
    list_display_links = ("reference", "full_name")
    list_filter = ("status", "project_type", "created_at")
    search_fields = (
        "reference",
        "full_name",
        "email",
        "project_type",
        "service",
        "description",
        "target_budget",
    )
    readonly_fields = ("reference", "created_at")
    date_hierarchy = "created_at"
    ordering = ("-created_at",)
    list_per_page = 20

    fieldsets = (
        ("Client Information", {
            "fields": ("reference", "full_name", "email"),
        }),
        ("Project Requirements", {
            "fields": (
                "project_type",
                "service",
                "features",
                "description",
            ),
        }),
        ("Budget & Timeline", {
            "fields": (
                "estimated_min",
                "estimated_max",
                "currency",
                "target_budget",
                "customer_bid",
                "target_timeline",
            ),
        }),
        ("Request Management", {
            "fields": ("status", "created_at"),
        }),
    )


@admin.register(InternshipApplication, site=loopx_admin_site)
class InternshipApplicationAdmin(
    LoopXApplicationAdminMixin,
    admin.ModelAdmin,
):
    list_display = (
        "full_name",
        "email",
        "phone",
        "domain",
        "duration",
        "resume_link",
        "status_badge",
        "created_at",
    )
    list_display_links = ("full_name",)
    list_filter = ("status", "domain", "duration", "created_at")
    search_fields = (
        "full_name",
        "email",
        "phone",
        "college",
        "degree",
    )
    readonly_fields = ("created_at", "resume_link")
    date_hierarchy = "created_at"
    ordering = ("-created_at",)
    list_per_page = 20

    fieldsets = (
        ("Applicant Information", {
            "fields": (
                "full_name",
                "email",
                "phone",
                "college",
                "degree",
                "graduation_year",
            ),
        }),
        ("Internship Preferences", {
            "fields": ("domain", "duration", "cover_letter"),
        }),
        ("Resume", {
            "fields": ("resume", "resume_link"),
        }),
        ("Application Management", {
            "fields": ("status", "created_at"),
        }),
    )

    @admin.display(description="Resume")
    def resume_link(self, obj):
        if obj and obj.resume:
            return format_html(
                '<a href="{}" target="_blank" rel="noopener noreferrer">'
                'Open resume ↗</a>',
                obj.resume.url,
            )
        return "No resume uploaded"
