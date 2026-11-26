
import io
import zipfile
from pathlib import Path

from rest_framework import serializers

from .models import ContactEnquiry, InternshipApplication


# ============================================================
# RESUME CONFIGURATION
# ============================================================

MAX_RESUME_SIZE = 5 * 1024 * 1024
MAX_DOCX_ENTRIES = 4096
MAX_DOCX_UNCOMPRESSED_SIZE = 20 * 1024 * 1024

PDF_SIGNATURE = b"%PDF-"
DOC_SIGNATURE = bytes.fromhex("D0CF11E0A1B11AE1")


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
        raise ValueError("The uploaded file is not a valid PDF.")


def _validate_doc(content):
    if not content.startswith(DOC_SIGNATURE):
        raise ValueError("The uploaded file is not a valid DOC document.")


def _validate_docx(content):
    try:
        with zipfile.ZipFile(io.BytesIO(content)) as document:

            entries = document.infolist()

            if len(entries) > MAX_DOCX_ENTRIES:
                raise ValueError(
                    "The DOCX file contains too many entries."
                )

            total_size = sum(
                entry.file_size for entry in entries
            )

            if total_size > MAX_DOCX_UNCOMPRESSED_SIZE:
                raise ValueError(
                    "The DOCX file exceeds the allowed expanded size."
                )

            names = {entry.filename for entry in entries}

            required_files = {
                "[Content_Types].xml",
                "word/document.xml",
            }

            if not required_files.issubset(names):
                raise ValueError(
                    "The uploaded DOCX document is incomplete."
                )

            for entry in entries:
                normalized_path = entry.filename.replace("\\", "/")
                entry_path = Path(normalized_path)

                if (
                    entry_path.is_absolute()
                    or ".." in entry_path.parts
                ):
                    raise ValueError(
                        "The DOCX archive contains an unsafe path."
                    )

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

    allowed_extensions = {".pdf", ".doc", ".docx"}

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
        raise ValueError("The uploaded resume is empty.")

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
# CONTACT ENQUIRY SERIALIZER
# ============================================================

class ContactEnquirySerializer(serializers.ModelSerializer):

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

class InternshipApplicationSerializer(serializers.ModelSerializer):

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
    # RESUME VALIDATION
    # --------------------------------------------------------

    def validate_resume(self, value):

        try:
            _validate_resume_file(value)

        except (ValueError, OSError) as exc:
            raise serializers.ValidationError(str(exc)) from exc

        value.seek(0)
        return value
