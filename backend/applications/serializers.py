
import http.client
import json
import os
from pathlib import Path
import secrets
import urllib.error
import urllib.parse
import urllib.request
import zipfile

from rest_framework import serializers
from .models import (
    ContactEnquiry,
    InternshipApplication,
)


class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(
        self,
        request,
        response,
        code,
        message,
        headers,
        new_url,
    ):
        return None


def _open_scanner_request(request, timeout):
    opener = urllib.request.build_opener(_NoRedirectHandler)
    return opener.open(request, timeout=timeout)


def _scan_resume(value):
    scanner_url = os.environ.get("RESUME_SCANNER_URL", "").strip()
    scanner_token = os.environ.get("RESUME_SCANNER_TOKEN", "").strip()
    try:
        parsed_url = urllib.parse.urlsplit(scanner_url)
        timeout = int(os.environ.get("RESUME_SCANNER_TIMEOUT", "15"))
        parsed_url.port
    except ValueError as error:
        raise serializers.ValidationError(
            "Resume scanner configuration is invalid."
        ) from error

    if (
        parsed_url.scheme != "https"
        or not parsed_url.hostname
        or parsed_url.username is not None
        or parsed_url.password is not None
        or len(scanner_token) < 32
        or timeout < 1
        or timeout > 60
    ):
        raise serializers.ValidationError(
            "Secure resume scanning is not configured."
        )

    boundary = secrets.token_hex(16)
    filename = (
        Path(value.name).name
        .replace('"', "_")
        .replace("\r", "_")
        .replace("\n", "_")
    )
    value.seek(0)
    try:
        content = value.read()
    finally:
        value.seek(0)

    body = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="{filename}"\r\n'
        "Content-Type: application/octet-stream\r\n\r\n"
    ).encode("utf-8") + content + f"\r\n--{boundary}--\r\n".encode("utf-8")
    request = urllib.request.Request(
        scanner_url,
        data=body,
        method="POST",
        headers={
            "Authorization": f"Bearer {scanner_token}",
            "Content-Type": f"multipart/form-data; boundary={boundary}",
        },
    )

    try:
        with _open_scanner_request(request, timeout=timeout) as response:
            response_body = response.read(4097)
        if len(response_body) > 4096:
            raise ValueError("Scanner response is too large.")
        scan_result = json.loads(response_body.decode("utf-8"))
    except (
        urllib.error.URLError,
        http.client.HTTPException,
        TimeoutError,
        json.JSONDecodeError,
        UnicodeDecodeError,
        OSError,
        ValueError,
    ) as error:
        raise serializers.ValidationError(
            "Resume malware scanning is temporarily unavailable."
        ) from error

    if not isinstance(scan_result, dict):
        raise serializers.ValidationError(
            "Resume malware scanning returned an invalid result."
        )

    scan_status = str(scan_result.get("status", "")).lower()
    is_malicious = (
        scan_result.get("infected") is True
        or scan_result.get("malicious") is True
        or scan_status in {"infected", "malicious", "threat"}
    )
    if (
        scan_result.get("clean") is not True
        or scan_status != "clean"
        or is_malicious
    ):
        raise serializers.ValidationError(
            "The uploaded resume did not pass the malware scan and was rejected."
        )


class ContactEnquirySerializer(serializers.ModelSerializer):
    def validate_name(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError(
                "Enter a valid name."
            )
        return value.strip()

    def validate_message(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError(
                "Enter a message."
            )
        if len(value) > 5000:
            raise serializers.ValidationError(
                "Message must be 5000 characters or fewer."
            )
        return value

    class Meta:
        model = ContactEnquiry
        fields = "__all__"
        read_only_fields = ["id", "status", "created_at"]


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
                    entries = document.infolist()
                    document_files = set(document.namelist())
                    total_uncompressed_size = sum(
                        item.file_size for item in document.infolist()
                    )

                    if (
                        len(entries) > 4096
                        or "[Content_Types].xml" not in document_files
                        or "word/document.xml" not in document_files
                        or total_uncompressed_size > 20 * 1024 * 1024
                        or document.testzip() is not None
                    ):
                        raise serializers.ValidationError(
                            "The uploaded file is not a valid DOCX document."
                        )
            except (
                EOFError,
                NotImplementedError,
                OSError,
                RuntimeError,
                zipfile.BadZipFile,
                zipfile.LargeZipFile,
            ) as error:
                raise serializers.ValidationError(
                    "The uploaded file is not a valid DOCX document."
                ) from error
            finally:
                value.seek(0)

        _scan_resume(value)

        return value

    def validate_graduation_year(self, value):
        if value < 2000 or value > 2100:
            raise serializers.ValidationError(
                "Enter a valid graduation year."
            )
        return value
