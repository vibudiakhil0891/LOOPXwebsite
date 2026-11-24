
import os
import zipfile
from pathlib import Path

from defusedxml import ElementTree as ET
from defusedxml.common import DefusedXmlException

from rest_framework import serializers
from rest_framework.exceptions import ValidationError


MAX_RESUME_SIZE = 5 * 1024 * 1024
MAX_DOCX_UNCOMPRESSED_SIZE = 20 * 1024 * 1024
MAX_DOCX_FILES = 4096
MAX_XML_SIZE = 5 * 1024 * 1024


def validate_docx_archive(uploaded_file):
    """
    Validate DOCX ZIP structure and XML.
    This is structural validation, NOT malware scanning.
    """

    uploaded_file.seek(0)

    try:
        with zipfile.ZipFile(uploaded_file, "r") as archive:

            files = archive.infolist()

            if not files or len(files) > MAX_DOCX_FILES:
                raise ValidationError("Invalid DOCX document.")

            required_files = {
                "[Content_Types].xml",
                "word/document.xml",
            }

            names = set()
            total_uncompressed = 0

            for info in files:
                name = info.filename
                normalized = name.replace("\\", "/")
                parts = normalized.split("/")

                # Reject unsafe archive paths.
                if (
                    normalized.startswith("/")
                    or ".." in parts
                    or "\x00" in name
                ):
                    raise ValidationError(
                        "Unsafe DOCX archive structure."
                    )

                # Reject duplicate entries.
                if name in names:
                    raise ValidationError(
                        "DOCX contains duplicate entries."
                    )

                names.add(name)

                # Reject encrypted files.
                if info.flag_bits & 0x1:
                    raise ValidationError(
                        "Encrypted DOCX files are not accepted."
                    )

                # Reject symbolic links.
                unix_mode = (info.external_attr >> 16) & 0xFFFF

                if (unix_mode & 0o170000) == 0o120000:
                    raise ValidationError(
                        "Invalid DOCX archive entry."
                    )

                total_uncompressed += info.file_size

                if total_uncompressed > MAX_DOCX_UNCOMPRESSED_SIZE:
                    raise ValidationError(
                        "DOCX expands beyond the allowed size."
                    )

                # Reject suspicious compression ratios.
                if info.file_size > 0 and info.compress_size == 0:
                    raise ValidationError(
                        "Suspicious DOCX compression."
                    )

                if (
                    info.compress_size > 0
                    and info.file_size / info.compress_size > 100
                ):
                    raise ValidationError(
                        "Suspicious DOCX compression ratio."
                    )

                # Reject macro-enabled content.
                if "vbaproject.bin" in name.lower():
                    raise ValidationError(
                        "Macro-enabled documents are not accepted."
                    )

                # Reject embedded executable or OLE objects.
                lower_name = normalized.lower()

                if (
                    lower_name.startswith("word/embeddings/")
                    or lower_name.startswith("word/activex/")
                ):
                    raise ValidationError(
                        "Embedded objects are not accepted."
                    )

            if not required_files.issubset(names):
                raise ValidationError(
                    "Invalid DOCX document structure."
                )

            # Validate XML files safely.
            for info in files:

                lower_name = info.filename.lower()

                if lower_name.endswith((".xml", ".rels")):

                    if info.file_size > MAX_XML_SIZE:
                        raise ValidationError(
                            "DOCX XML file is too large."
                        )

                    try:
                        xml_content = archive.read(info)
                        ET.fromstring(xml_content)

                    except (ET.ParseError, DefusedXmlException):
                        raise ValidationError(
                            "DOCX contains invalid or unsafe XML."
                        )

            # Verify archive CRC integrity.
            if archive.testzip() is not None:
                raise ValidationError(
                    "DOCX archive is corrupted."
                )

    except zipfile.BadZipFile:
        raise ValidationError(
            "Invalid or corrupted DOCX file."
        )

    except (OSError, RuntimeError, ValueError, zipfile.LargeZipFile):
        raise ValidationError(
            "Unable to validate DOCX file."
        )

    finally:
        uploaded_file.seek(0)


# Add this method inside your existing InternshipApplicationSerializer.

def validate_resume(self, value):

    allowed_extensions = {
        ".pdf",
        ".doc",
        ".docx",
    }

    extension = Path(value.name).suffix.lower()

    # Validate extension.
    if extension not in allowed_extensions:
        raise ValidationError(
            "Only PDF, DOC and DOCX resume files are allowed."
        )

    # Validate empty files.
    if value.size <= 0:
        raise ValidationError(
            "The uploaded resume is empty."
        )

    # Validate maximum file size.
    if value.size > MAX_RESUME_SIZE:
        raise ValidationError(
            "Resume size must not exceed 5 MB."
        )

    value.seek(0)
    file_header = value.read(8)

    # PDF validation.
    if extension == ".pdf":

        if not file_header.startswith(b"%PDF-"):
            raise ValidationError(
                "Invalid PDF file."
            )

    # Legacy Microsoft Word DOC validation.
    elif extension == ".doc":

        expected_signature = bytes.fromhex(
            "D0CF11E0A1B11AE1"
        )

        if file_header != expected_signature:
            raise ValidationError(
                "Invalid DOC file."
            )

    # Microsoft Word DOCX validation.
    elif extension == ".docx":

        validate_docx_archive(value)

    value.seek(0)

    # No malware scanner is configured.
    # Only structural validation is performed.

    return value
