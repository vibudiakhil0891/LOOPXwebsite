import io
import zipfile
import os
from unittest.mock import MagicMock, patch

from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import SimpleTestCase
from rest_framework.test import APITestCase

from .serializers import (
    InternshipApplicationSerializer,
    ProjectQuoteSerializer,
)


class ProjectQuoteSerializerTests(SimpleTestCase):
    def setUp(self):
        self.payload = {
            "full_name": "Test Customer",
            "email": "customer@example.com",
            "project_type": "Website",
            "estimated_min": "1000.00",
            "estimated_max": "2000.00",
        }

    def test_rejects_negative_estimate(self):
        serializer = ProjectQuoteSerializer(data={
            **self.payload,
            "estimated_min": "-1.00",
        })

        self.assertFalse(serializer.is_valid())
        self.assertIn("estimated_min", serializer.errors)

    def test_rejects_maximum_below_minimum(self):
        serializer = ProjectQuoteSerializer(data={
            **self.payload,
            "estimated_min": "2000.00",
            "estimated_max": "1000.00",
        })

        self.assertFalse(serializer.is_valid())
        self.assertIn("estimated_max", serializer.errors)

    def test_rejects_negative_customer_bid(self):
        serializer = ProjectQuoteSerializer(data={
            **self.payload,
            "customer_bid": "-1.00",
        })

        self.assertFalse(serializer.is_valid())
        self.assertIn("customer_bid", serializer.errors)


class InternshipApplicationSerializerTests(SimpleTestCase):
    def setUp(self):
        self.payload = {
            "full_name": "Test Applicant",
            "email": "applicant@example.com",
            "phone": "+911234567890",
            "college": "Test College",
            "degree": "B.Tech",
            "graduation_year": "2027",
            "domain": "Web Development",
            "duration": "3 months",
        }

    def serialize_resume(self, name, content, content_type):
        return InternshipApplicationSerializer(data={
            **self.payload,
            "resume": SimpleUploadedFile(name, content, content_type),
        })

    def test_accepts_pdf_with_pdf_signature(self):
        serializer = self.serialize_resume(
            "resume.pdf",
            b"%PDF-1.7\nvalid test file",
            "application/pdf",
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)

    def test_rejects_file_with_pdf_extension_and_invalid_content(self):
        serializer = self.serialize_resume(
            "resume.pdf",
            b"not a PDF",
            "application/pdf",
        )

        self.assertFalse(serializer.is_valid())
        self.assertIn("resume", serializer.errors)

    def test_accepts_docx_container_with_word_document(self):
        content = io.BytesIO()
        with zipfile.ZipFile(content, "w") as document:
            document.writestr("[Content_Types].xml", "<Types />")
            document.writestr("word/document.xml", "<document />")

        serializer = self.serialize_resume(
            "resume.docx",
            content.getvalue(),
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)

    def test_rejects_invalid_docx_container(self):
        serializer = self.serialize_resume(
            "resume.docx",
            b"not a DOCX",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        )

        self.assertFalse(serializer.is_valid())
        self.assertIn("resume", serializer.errors)

    def test_rejects_resume_in_production_when_scanner_is_not_configured(self):
        with patch.dict(
            os.environ,
            {"DEBUG": "False", "RESUME_SCANNER_URL": ""},
            clear=False,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    def test_accepts_resume_after_clean_scanner_result(self):
        response = MagicMock()
        response.read.return_value = b'{"status":"clean"}'
        response.__enter__.return_value = response

        with patch.dict(
            os.environ,
            {
                "DEBUG": "False",
                "RESUME_SCANNER_URL": "https://scanner.example/v1/scan",
                "RESUME_SCANNER_TOKEN": "test-token",
            },
            clear=False,
        ), patch(
            "applications.serializers.urllib.request.urlopen",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertTrue(serializer.is_valid(), serializer.errors)

    def test_rejects_resume_after_malicious_scanner_result(self):
        response = MagicMock()
        response.read.return_value = b'{"infected":true}'
        response.__enter__.return_value = response

        with patch.dict(
            os.environ,
            {
                "DEBUG": "False",
                "RESUME_SCANNER_URL": "https://scanner.example/v1/scan",
            },
            clear=False,
        ), patch(
            "applications.serializers.urllib.request.urlopen",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)


class ContactThrottleTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_contact_endpoint_throttles_repeated_requests(self):
        payload = {
            "name": "Test Customer",
            "email": "customer@example.com",
            "interest": "software",
            "message": "Test message",
        }

        responses = [
            self.client.post("/api/contact/", payload, format="json")
            for _ in range(6)
        ]

        self.assertTrue(all(response.status_code == 201 for response in responses[:5]))
        self.assertEqual(responses[-1].status_code, 429)
