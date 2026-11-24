import io
import os
import tempfile
import zipfile
from pathlib import Path
from unittest.mock import MagicMock, patch

from django.core.cache import cache
from django.core.files.uploadedfile import SimpleUploadedFile
from django.contrib.auth import get_user_model
from django.test import SimpleTestCase, TestCase, override_settings
from django.urls import Resolver404, resolve, reverse
from rest_framework.test import APITestCase

from .models import InternshipApplication
from .serializers import (
    InternshipApplicationSerializer,
    _NoRedirectHandler,
)


class RemovedQuoteEndpointTests(SimpleTestCase):
    def test_quote_submission_endpoint_is_not_registered(self):
        with self.assertRaises(Resolver404):
            resolve("/api/quotes/")


class AdminDashboardWithoutQuotesTests(TestCase):
    def test_dashboard_renders_without_quote_workflow(self):
        admin = get_user_model().objects.create_superuser(
            username="dashboard-test-admin",
            email="dashboard-admin@example.com",
            password="unused-test-password",
        )
        self.client.force_login(admin)

        response = self.client.get(reverse("admin:index"), secure=True)

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Contact enquiries")
        self.assertContains(response, "Internship applications")
        self.assertNotContains(response, "Project requests")


@override_settings(DEBUG=True)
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

    def assert_valid_after_clean_scan(self, serializer):
        response = MagicMock()
        response.read.return_value = b'{"clean":true,"status":"clean"}'
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }
        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ):
            self.assertTrue(serializer.is_valid(), serializer.errors)

    def test_accepts_pdf_with_pdf_signature(self):
        serializer = self.serialize_resume(
            "resume.pdf",
            b"%PDF-1.7\nvalid test file",
            "application/pdf",
        )

        self.assert_valid_after_clean_scan(serializer)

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

        self.assert_valid_after_clean_scan(serializer)

    def test_rejects_invalid_docx_container(self):
        serializer = self.serialize_resume(
            "resume.docx",
            b"not a DOCX",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        )

        self.assertFalse(serializer.is_valid())
        self.assertIn("resume", serializer.errors)

    def test_rejects_docx_with_too_many_entries(self):
        content = io.BytesIO()
        with zipfile.ZipFile(content, "w") as document:
            document.writestr("[Content_Types].xml", "<Types />")
            document.writestr("word/document.xml", "<document />")
            for index in range(4095):
                document.writestr(f"word/extra-{index}", b"")

        serializer = self.serialize_resume(
            "resume.docx",
            content.getvalue(),
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        )

        self.assertFalse(serializer.is_valid())
        self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_resume_in_production_without_scanner_configuration(self):
        with patch.dict(
            os.environ,
            {"RESUME_SCANNER_URL": "", "RESUME_SCANNER_TOKEN": ""},
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_accepts_resume_after_clean_scanner_result(self):
        response = MagicMock()
        response.read.return_value = b'{"clean":true,"status":"clean"}'
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ) as urlopen:
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertTrue(serializer.is_valid(), serializer.errors)
            request = urlopen.call_args.args[0]
            self.assertEqual(request.full_url, "https://scanner.example/scan/")
            self.assertEqual(request.get_header("Authorization"), f"Bearer {'x' * 32}")
            self.assertIn(b'name="file"', request.data)
            self.assertIn(b"%PDF-1.7", request.data)
            self.assertEqual(urlopen.call_args.kwargs["timeout"], 15)

    def test_scanner_redirects_are_not_followed(self):
        handler = _NoRedirectHandler()

        self.assertIsNone(
            handler.redirect_request(
                None,
                None,
                302,
                "Found",
                {},
                "https://other.example/scan/",
            )
        )

    @override_settings(DEBUG=False)
    def test_rejects_resume_after_malicious_scanner_result(self):
        response = MagicMock()
        response.read.return_value = b'{"infected":true}'
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_conflicting_clean_scanner_result(self):
        response = MagicMock()
        response.read.return_value = b'{"clean":false,"status":"clean"}'
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_resume_when_scanner_is_unavailable(self):
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            side_effect=OSError("scanner unavailable"),
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_non_https_scanner_url(self):
        scanner_env = {
            "RESUME_SCANNER_URL": "http://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request"
        ) as urlopen:
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)
            urlopen.assert_not_called()

    @override_settings(DEBUG=False)
    def test_rejects_non_explicit_clean_scanner_response(self):
        response = MagicMock()
        response.read.return_value = b'{"status":"clean"}'
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_malformed_scanner_json(self):
        response = MagicMock()
        response.read.return_value = b"not-json"
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_non_object_scanner_json(self):
        response = MagicMock()
        response.read.return_value = b"[]"
        response.__enter__.return_value = response
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            return_value=response,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)

    @override_settings(DEBUG=False)
    def test_rejects_scanner_timeout(self):
        scanner_env = {
            "RESUME_SCANNER_URL": "https://scanner.example/scan/",
            "RESUME_SCANNER_TOKEN": "x" * 32,
        }

        with patch.dict(os.environ, scanner_env), patch(
            "applications.serializers._open_scanner_request",
            side_effect=TimeoutError,
        ):
            serializer = self.serialize_resume(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            )

            self.assertFalse(serializer.is_valid())
            self.assertIn("resume", serializer.errors)


@override_settings(DEBUG=False)
class InternshipResumeDownloadTests(TestCase):
    def setUp(self):
        self.media_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.media_dir.cleanup)
        self.settings_override = override_settings(
            MEDIA_ROOT=self.media_dir.name,
        )
        self.settings_override.enable()
        self.addCleanup(self.settings_override.disable)

    def test_resume_download_requires_authenticated_admin(self):
        application = InternshipApplication.objects.create(
            full_name="Test Applicant",
            email="applicant@example.com",
            phone="+911234567890",
            college="Test College",
            degree="B.Tech",
            graduation_year="2027",
            domain="Web Development",
            duration="3 months",
            resume=SimpleUploadedFile(
                "resume.pdf",
                b"%PDF-1.7\nvalid test file",
                "application/pdf",
            ),
        )
        url = reverse(
            "admin:internship-resume-download",
            args=[application.pk],
        )

        anonymous = self.client.get(url, secure=True)
        self.assertIn(anonymous.status_code, (301, 302))

        user = get_user_model().objects.create_superuser(
            username="loopx-test-admin",
            email="admin@example.com",
            password="unused-test-password",
        )
        self.client.force_login(user)
        authenticated = self.client.get(url, secure=True)

        self.assertEqual(authenticated.status_code, 200)
        self.assertIn(
            "no-store",
            authenticated["Cache-Control"],
        )
        self.assertIn(
            "private",
            authenticated["Cache-Control"],
        )
        authenticated.close()
        application.resume.delete(save=False)


@override_settings(DEBUG=False)
class InternshipScannerEndpointTests(APITestCase):
    def setUp(self):
        self.media_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.media_dir.cleanup)
        self.settings_override = override_settings(
            MEDIA_ROOT=self.media_dir.name,
        )
        self.settings_override.enable()
        self.addCleanup(self.settings_override.disable)
        self.env_patch = patch.dict(
            os.environ,
            {
                "RESUME_SCANNER_URL": "https://scanner.example/scan/",
                "RESUME_SCANNER_TOKEN": "x" * 32,
            },
        )
        self.env_patch.start()
        self.addCleanup(self.env_patch.stop)

    def submit_application(self):
        return self.client.post(
            "/api/internship-applications/",
            {
                "full_name": "Test Applicant",
                "email": "applicant@example.com",
                "phone": "+911234567890",
                "college": "Test College",
                "degree": "B.Tech",
                "graduation_year": "2027",
                "domain": "Web Development",
                "duration": "3 months",
                "resume": SimpleUploadedFile(
                    "resume.pdf",
                    b"%PDF-1.7\nvalid test file",
                    "application/pdf",
                ),
            },
            format="multipart",
            secure=True,
        )

    def scanner_response(self, body):
        response = MagicMock()
        response.read.return_value = body
        response.__enter__.return_value = response
        return response

    @patch("applications.serializers._open_scanner_request")
    def test_infected_upload_is_not_persisted(self, urlopen):
        urlopen.return_value = self.scanner_response(
            b'{"clean":false,"infected":true,"status":"infected"}'
        )

        response = self.submit_application()

        self.assertEqual(response.status_code, 400)
        self.assertEqual(InternshipApplication.objects.count(), 0)
        self.assertEqual(list(Path(self.media_dir.name).rglob("*")), [])

    @patch("applications.serializers._open_scanner_request")
    def test_clean_upload_is_persisted_after_scanner_acceptance(self, urlopen):
        urlopen.return_value = self.scanner_response(
            b'{"clean":true,"status":"clean"}'
        )

        response = self.submit_application()

        self.assertEqual(response.status_code, 201, response.data)
        application = InternshipApplication.objects.get()
        self.assertTrue(application.resume.storage.exists(application.resume.name))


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
            self.client.post(
                "/api/contact/",
                payload,
                format="json",
                secure=True,
            )
            for _ in range(6)
        ]

        self.assertTrue(all(response.status_code == 201 for response in responses[:5]))
        self.assertEqual(responses[-1].status_code, 429)
