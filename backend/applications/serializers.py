
from pathlib import Path
import zipfile
import json
import os
import urllib.request
import urllib.error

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

    def validate_estimated_min(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "The minimum estimate cannot be negative."
            )
        return value

    def validate_estimated_max(self, value):
        if value < 0:
            raise serializers.ValidationError(
                "The maximum estimate cannot be negative."
            )
        return value

    def validate_customer_bid(self, value):
        if value is not None and value < 0:
            raise serializers.ValidationError(
                "The customer bid cannot be negative."
            )
        return value

    def validate(self, attrs):
        minimum = attrs.get(
            "estimated_min",
            getattr(self.instance, "estimated_min", None),
        )
        maximum = attrs.get(
            "estimated_max",
            getattr(self.instance, "estimated_max", None),
        )

        if minimum is not None and maximum is not None and minimum > maximum:
            raise serializers.ValidationError({
                "estimated_max": (
                    "The maximum estimate must be at least the minimum estimate."
                )
            })

        return attrs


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
        extension = Path(value.name).suffix.lower()
        allowed_extensions = {".pdf", ".doc", ".docx"}

        if extension not in allowed_extensions:
            raise serializers.ValidationError(
                "Upload a PDF, DOC, or DOCX resume."
            )

        if value.size > 5 * 1024 * 1024:
            raise serializers.ValidationError(
                "Resume must be smaller than 5 MB."
            )

        value.seek(0)
        signature = value.read(8)
        value.seek(0)

        if extension == ".pdf" and not signature.startswith(b"%PDF-"):
            raise serializers.ValidationError(
                "The uploaded file is not a valid PDF."
            )

        if extension == ".doc" and signature != b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1":
            raise serializers.ValidationError(
                "The uploaded file is not a valid DOC document."
            )

        if extension == ".docx":
            try:
                with zipfile.ZipFile(value) as document:
                    document_files = set(document.namelist())
                    total_uncompressed_size = sum(
                        item.file_size for item in document.infolist()
                    )

                    if (
                        "[Content_Types].xml" not in document_files
                        or "word/document.xml" not in document_files
                        or total_uncompressed_size > 20 * 1024 * 1024
                    ):
                        raise serializers.ValidationError(
                            "The uploaded file is not a valid DOCX document."
                        )
            except zipfile.BadZipFile as error:
                raise serializers.ValidationError(
                    "The uploaded file is not a valid DOCX document."
                ) from error
            finally:
                value.seek(0)

        scanner_url = os.environ.get("RESUME_SCANNER_URL", "").strip()
        debug = os.environ.get("DEBUG", "False").lower() == "true"

        if not debug and not scanner_url:
            raise serializers.ValidationError(
                "Resume scanning is not configured. "
                "The upload could not be accepted."
            )

        if scanner_url:
            try:
                value.seek(0)
                content = value.read()
                value.seek(0)
                boundary = "loopx-resume-scanner"
                filename = Path(value.name).name
                body = (
                    f"--{boundary}\r\n"
                    f'Content-Disposition: form-data; name="file"; filename="{filename}"\r\n'
                    f"Content-Type: application/octet-stream\r\n\r\n"
                ).encode("utf-8") + content + (
                    f"\r\n--{boundary}--\r\n"
                ).encode("utf-8")

                request = urllib.request.Request(
                    scanner_url,
                    data=body,
                    method="POST",
                    headers={
                        "Content-Type": (
                            f"multipart/form-data; boundary={boundary}"
                        ),
                    },
                )
                scanner_token = os.environ.get(
                    "RESUME_SCANNER_TOKEN",
                    "",
                ).strip()
                if scanner_token:
                    request.add_header(
                        "Authorization",
                        f"Bearer {scanner_token}",
                    )

                timeout = int(
                    os.environ.get("RESUME_SCANNER_TIMEOUT", "15")
                )
                with urllib.request.urlopen(
                    request,
                    timeout=timeout,
                ) as response:
                    scan_result = json.loads(
                        response.read().decode("utf-8")
                    )

                status = str(
                    scan_result.get("status", "")
                ).lower()
                clean = scan_result.get("clean")
                infected = scan_result.get("infected")
                malicious = scan_result.get("malicious")

                is_clean = (
                    clean is True
                    or status in {"clean", "ok", "no_threat"}
                )
                is_malicious = (
                    infected is True
                    or malicious is True
                    or status in {"infected", "malicious", "threat"}
                )
                if not is_clean or is_malicious:
                    raise serializers.ValidationError(
                        "The uploaded resume did not pass the malware scan "
                        "and was rejected."
                    )
            except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as error:
                raise serializers.ValidationError(
                    "Resume malware scanning is temporarily unavailable."
                ) from error
            except (ValueError, OverflowError) as error:
                raise serializers.ValidationError(
                    "Resume scanner configuration is invalid."
                ) from error

        return value

    def validate_graduation_year(self, value):
        if value < 2000 or value > 2100:
            raise serializers.ValidationError(
                "Enter a valid graduation year."
            )
        return value
