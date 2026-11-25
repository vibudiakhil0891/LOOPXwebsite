import io
import ipaddress
import json
import logging
import os
import secrets
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

from rest_framework import serializers

from .models import ContactEnquiry, InternshipApplication


logger = logging.getLogger(__name__)


# ============================================================
# RESUME CONFIGURATION
# ============================================================

MAX_RESUME_SIZE = 5 * 1024 * 1024
MAX_SCANNER_RESPONSE_SIZE = 64 * 1024
MAX_DOCX_ENTRIES = 4096
MAX_DOCX_UNCOMPRESSED_SIZE = 20 * 1024 * 1024
SCANNER_TIMEOUT = 15

PDF_SIGNATURE = b"%PDF-"
DOC_SIGNATURE = bytes.fromhex("D0CF11E0A1B11AE1"


)


# ============================================================
# PREVENT SCANNER REDIRECTS
# ============================================================

class _NoRedirectHandler(urllib.request.HTTPRedirectHandler):

    def redirect_request(
        self,
        req,
        fp,
        code,
        msg,
        headers,
        newurl,
    ):
        return None


def _open_scanner_request(request, timeout=SCANNER_TIMEOUT):

    opener = urllib.request.build_opener(
        _NoRedirectHandler()
    )

    return opener.open(
        request,
        timeout=timeout,
    )


# ============================================================
# SCANNER URL VALIDATION
# ============================================================

def _validate_scanner_configuration():

    scanner_url = os.environ.get(
        "RESUME_SCANNER_URL",
        "",
    ).strip()

    scanner_token = os.environ.get(
        "RESUME_SCANNER_TOKEN",
        "",
    ).strip()

    if not scanner_url or not scanner_token:
        raise ValueError(
            "Secure resume scanning is not configured."
        )

    try:
        parsed = urllib.parse.urlsplit(scanner_url)

        if (
            parsed.scheme.lower() != "https"
            or not parsed.hostname
            or parsed.username
            or parsed.password
            or parsed.fragment
        ):
            raise ValueError()

        if parsed.port is not None and not (
            1 <= parsed.port <= 65535
        ):
            raise ValueError()

        hostname = parsed.hostname.lower()

        if hostname in (
            "localhost",
            "localhost.localdomain",
        ):
            raise ValueError()

        try:
            ip = ipaddress.ip_address(hostname)

            if not ip.is_global:
                raise ValueError()

        except ValueError as exc:

            if hostname.replace(".", "").isdigit():
                raise ValueError() from exc

    except ValueError as exc:
        raise ValueError(
            "Resume scanner URL must be a valid HTTPS URL."
        ) from exc

    if len(scanner_token) < 32:
        raise ValueError(
            "Resume scanner authentication token is invalid."
        )

    if any(
        ord(char) < 33 or ord(char) > 126
        for char in scanner_token
    ):
        raise ValueError(
            "Resume scanner authentication token is invalid."
        )

    return scanner_url, scanner_token


# ============================================================
# RESUME FILE VALIDATION
# ============================================================

def _read_uploaded_file(upload):

    upload.seek(0)
    content = upload.read()
    upload.seek(0)

    return content


def _validate_pdf(content):

    if not content.startswith(PDF_SIGNATURE):
        raise ValueError(
            "The uploaded file is not a valid PDF."
        )


def _validate_doc(content):

    if not content.startswith(DOC_SIGNATURE):
        raise ValueError(
            "The uploaded file is not a valid DOC document."
        )


def _validate_docx(content):

    try:
        with zipfile.ZipFile(
            io.BytesIO(content)
        ) as document:

            entries = document.infolist()

            if len(entries) > MAX_DOCX_ENTRIES:
                raise ValueError(
                    "The DOCX file contains too many entries."
                )

            total_size = sum(
                entry.file_size
                for entry in entries
            )

            if total_size > MAX_DOCX_UNCOMPRESSED_SIZE:
                raise ValueError(
                    "The DOCX file exceeds the allowed expanded size."
                )

            names = {
                entry.filename
                for entry in entries
            }

            required_files = {
                "[Content_Types].xml",
                "word/document.xml",
            }

            if not required_files.issubset(names):
                raise ValueError(
                    "The uploaded DOCX document is incomplete."
                )

            # Reject suspicious archive paths.
            for entry in entries:

                entry_path = Path(entry.filename)

                if (
                    entry_path.is_absolute()
                    or ".." in entry_path.parts
                ):
                    raise ValueError(
                        "The DOCX archive contains an unsafe path."
                    )

            # Verify archive integrity.
            if document.testzip() is not None:
                raise ValueError(
                    "The DOCX archive is corrupted."
                )

    except (
        zipfile.BadZipFile,
        OSError,
        RuntimeError,
    ) as exc:

        raise ValueError(
            "The uploaded file is not a valid DOCX document."
        ) from exc


def _validate_resume_file(upload):

    filename = upload.name or ""
    extension = Path(filename).suffix.lower()

    allowed_extensions = {
        ".pdf",
        ".doc",
        ".docx",
    }

    if extension not in allowed_extensions:
        raise ValueError(
            "Only PDF, DOC and DOCX resumes are accepted."
        )

    if upload.size > MAX_RESUME_SIZE:
        raise ValueError(
            "Resume file size must not exceed 5 MB."
        )

    content = _read_uploaded_file(upload)

    if not content:
        raise ValueError(
            "The uploaded resume is empty."
        )

    if len(content) > MAX_RESUME_SIZE:
        raise ValueError(
            "Resume file size must not exceed 5 MB."
        )

    if extension == ".pdf":
        _validate_pdf(content)

    elif extension == ".doc":
        _validate_doc(content)

    elif extension == ".docx":
        _validate_docx(content)

    return content


# ============================================================
# SECURE CLAMAV SCANNER REQUEST
# ============================================================

def _build_multipart_request(
    scanner_url,
    scanner_token,
    filename,
    content,
):

    boundary = (
        "----LoopXResume"
        + secrets.token_hex(16)
    )

    # Avoid header injection and multipart manipulation.
    safe_filename = Path(filename).name

    safe_filename = (
        safe_filename
        .replace('"', "")
        .replace("\r", "")
        .replace("\n", "")
    )

    body = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; '
        f'filename="{safe_filename}"\r\n'
        "Content-Type: application/octet-stream\r\n"
        "\r\n"
    ).encode("utf-8")

    body += content

    body += (
        f"\r\n--{boundary}--\r\n"
    ).encode("ascii")

    request = urllib.request.Request(
        scanner_url,
        data=body,
        headers={
            "Authorization": (
                f"Bearer {scanner_token}"
            ),
            "Content-Type": (
                f"multipart/form-data; boundary={boundary}"
            ),
            "Accept": "application/json",
        },
        method="POST",
    )

    return request


# ============================================================
# SCAN RESUME
# ============================================================

def _scan_resume(upload, content):

    try:

        scanner_url, scanner_token = (
            _validate_scanner_configuration()
        )

        request = _build_multipart_request(
            scanner_url=scanner_url,
            scanner_token=scanner_token,
            filename=upload.name,
            content=content,
        )

        with _open_scanner_request(
            request,
            timeout=SCANNER_TIMEOUT,
        ) as response:

            response_body = response.read(
                MAX_SCANNER_RESPONSE_SIZE + 1
            )

        if len(response_body) > MAX_SCANNER_RESPONSE_SIZE:
            raise ValueError(
                "Scanner response is too large."
            )

        result = json.loads(
            response_body.decode("utf-8")
        )

        if not isinstance(result, dict):
            raise ValueError(
                "Invalid scanner response."
            )

        # Accept only an explicitly clean result.
        if (
            result.get("clean") is not True
            or result.get("status") != "clean"
            or result.get("infected") is True
        ):
            raise ValueError(
                "The resume did not pass malware scanning."
            )

    except Exception as exc:

        # IMPORTANT:
        # Keep the detailed exception in Render logs.
        # Never log the scanner token or resume contents.
        logger.exception(
            "Resume security scanner failed. "
            "Exception type: %s",
            type(exc).__name__,
        )

        raise serializers.ValidationError(
            {
                "resume": [
                    "Resume security scanning is temporarily "
                    "unavailable. Please try again later."
                ]
            }
        ) from exc


# ============================================================
# CONTACT ENQUIRY SERIALIZER
# ============================================================

class ContactEnquirySerializer(
    serializers.ModelSerializer
):

    class Meta:

        model = ContactEnquiry

        fields = [
            "id",
            "name",
            "email",
            "interest",
            "message",
            "status",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "status",
            "created_at",
        ]


# ============================================================
# INTERNSHIP APPLICATION SERIALIZER
# ============================================================

class InternshipApplicationSerializer(
    serializers.ModelSerializer
):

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

        read_only_fields = [
            "id",
            "status",
            "created_at",
        ]

    # --------------------------------------------------------
    # GRADUATION YEAR
    # --------------------------------------------------------

    def validate_graduation_year(self, value):

        if not 2000 <= value <= 2100:
            raise serializers.ValidationError(
                "Enter a valid graduation year."
            )

        return value

    # --------------------------------------------------------
    # RESUME VALIDATION AND MALWARE SCANNING
    # --------------------------------------------------------

    def validate_resume(self, value):

        try:

            content = _validate_resume_file(
                value
            )

        except (ValueError, OSError) as exc:

            raise serializers.ValidationError(
                str(exc)
            ) from exc

        # Fail closed:
        # A resume must pass scanning before acceptance.
        _scan_resume(
            upload=value,
            content=content,
        )

        value.seek(0)

        return value