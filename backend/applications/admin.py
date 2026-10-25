
from django.contrib import admin
from .models import (
    ContactEnquiry,
    ProjectQuote,
    InternshipApplication,
)


@admin.register(ContactEnquiry)
class ContactEnquiryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "interest",
        "status",
        "created_at",
    )
    list_filter = ("status", "interest", "created_at")
    search_fields = ("name", "email", "message")
    readonly_fields = ("created_at",)


@admin.register(ProjectQuote)
class ProjectQuoteAdmin(admin.ModelAdmin):
    list_display = (
        "reference",
        "full_name",
        "email",
        "project_type",
        "estimated_min",
        "estimated_max",
        "status",
        "created_at",
    )
    list_filter = ("status", "project_type", "created_at")
    search_fields = (
        "reference",
        "full_name",
        "email",
        "description",
    )
    readonly_fields = ("reference", "created_at")
    list_editable = ("status",)


@admin.register(InternshipApplication)
class InternshipApplicationAdmin(admin.ModelAdmin):
    list_display = (
        "full_name",
        "email",
        "phone",
        "domain",
        "duration",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "domain",
        "duration",
        "created_at",
    )

    search_fields = (
        "full_name",
        "email",
        "phone",
        "college",
        "degree",
    )

    readonly_fields = ("created_at",)
    list_editable = ("status",)
    date_hierarchy = "created_at"
    ordering = ("-created_at",)
