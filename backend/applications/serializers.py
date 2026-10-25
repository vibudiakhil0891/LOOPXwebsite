
from rest_framework import serializers
from .models import (
    ContactEnquiry,
    ProjectQuote,
    InternshipApplication,
)


class ContactEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactEnquiry
        fields = "__all__"
        read_only_fields = ["id", "status", "created_at"]


class ProjectQuoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectQuote
        fields = [
            "reference",
            "full_name",
            "email",
            "project_type",
            "service",
            "features",
            "estimated_min",
            "estimated_max",
            "currency",
            "target_budget",
            "customer_bid",
            "target_timeline",
            "description",
            "status",
            "created_at",
        ]
        read_only_fields = ["reference", "status", "created_at"]


class InternshipApplicationSerializer(serializers.ModelSerializer):
    resume = serializers.FileField(write_only=True)

    class Meta:
        model = InternshipApplication
        fields = [
            "id",
            "full_name",
            "email",
            "phone",
            "college",
            "degree",
            "graduation_year",
            "domain",
            "duration",
            "cover_letter",
            "resume",
            "status",
            "created_at",
        ]
        read_only_fields = ["id", "status", "created_at"]

    def validate_resume(self, value):
        allowed_extensions = (".pdf", ".doc", ".docx")

        if not value.name.lower().endswith(allowed_extensions):
            raise serializers.ValidationError(
                "Upload a PDF, DOC, or DOCX resume."
            )

        if value.size > 5 * 1024 * 1024:
            raise serializers.ValidationError(
                "Resume must be smaller than 5 MB."
            )

        return value

    def validate_graduation_year(self, value):
        if value < 2000 or value > 2100:
            raise serializers.ValidationError(
                "Enter a valid graduation year."
            )
        return value
