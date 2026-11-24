import io
import zipfile
from unittest.mock import patch

import pytest
from fastapi.testclient import TestClient

from app import clamav
from app.config import MAX_FILE_SIZE_BYTES, MAX_REQUEST_BODY_BYTES, Settings
from app.main import create_app


TOKEN = "test-scanner-token-" + "x" * 32
FRESH_VERSION = "ClamAV 1.4.3/27934/Mon Nov 23 08:00:00 2026"
PDF = b"%PDF-1.7\nvalid test file"


def scanner_settings(tmp_path):
    return Settings(
        api_token=TOKEN,
        clamd_host="127.0.0.1",
        clamd_port=3310,
        max_file_size_bytes=MAX_FILE_SIZE_BYTES,
        max_request_body_bytes=MAX_REQUEST_BODY_BYTES,
        max_concurrent_scans=4,
        scan_timeout_seconds=10,
        max_signature_age_seconds=86400,
        temp_dir=tmp_path,
    )


def post_file(client, filename, content, token=TOKEN):
    headers = {}
    if token is not None:
        headers["Authorization"] = f"Bearer {token}"
    return client.post(
        "/scan/",
        files={"file": (filename, content, "application/octet-stream")},
        headers=headers,
    )


def make_docx(extra_entries=0):
    content = io.BytesIO()
    with zipfile.ZipFile(content, "w") as document:
        document.writestr("[Content_Types].xml", "<Types />")
        document.writestr("word/document.xml", "<document />")
        for index in range(extra_entries):
            document.writestr(f"word/extra-{index}", b"")
    return content.getvalue()


def patch_fresh_database():
    return patch(
        "app.main.clamav.get_fresh_database_version",
        return_value=FRESH_VERSION,
    )


def test_clean_pdf_returns_django_contract_and_cleans_temp_file(tmp_path):
    settings = scanner_settings(tmp_path)
    app = create_app(settings)
    scanned_paths = []

    def scan(path, _settings):
        scanned_paths.append(path)
        assert path.exists()
        assert path.name.startswith("resume-")
        assert path.name != "original-name.pdf"
        assert path.read_bytes() == PDF
        return clamav.ScanResult.CLEAN

    with TestClient(app) as client, patch_fresh_database(), patch(
        "app.main.clamav.scan_file",
        side_effect=scan,
    ):
        response = post_file(client, "original-name.pdf", PDF)

    assert response.status_code == 200
    assert response.json() == {"clean": True, "status": "clean"}
    assert len(scanned_paths) == 1
    assert not scanned_paths[0].exists()
    assert list(tmp_path.iterdir()) == []


def test_clean_docx_is_scanned(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch_fresh_database(), patch(
        "app.main.clamav.scan_file",
        return_value=clamav.ScanResult.CLEAN,
    ) as scan:
        response = post_file(client, "resume.docx", make_docx())

    assert response.status_code == 200
    assert response.json() == {"clean": True, "status": "clean"}
    scan.assert_called_once()


def test_docx_with_too_many_entries_is_rejected(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client:
        response = post_file(
            client,
            "resume.docx",
            make_docx(extra_entries=4095),
        )

    assert response.status_code == 400
    assert list(tmp_path.iterdir()) == []


def test_infected_file_returns_infected_contract(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch_fresh_database(), patch(
        "app.main.clamav.scan_file",
        return_value=clamav.ScanResult.INFECTED,
    ):
        response = post_file(client, "resume.pdf", PDF)

    assert response.status_code == 200
    assert response.json() == {
        "clean": False,
        "infected": True,
        "status": "infected",
    }


@pytest.mark.parametrize(
    ("filename", "content"),
    [
        ("resume.exe", b"not a resume"),
        ("resume.pdf", b"not a PDF"),
        ("resume.docx", b"not a zip file"),
    ],
)
def test_invalid_files_are_rejected_and_removed(tmp_path, filename, content):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client:
        response = post_file(client, filename, content)

    assert response.status_code == 400
    assert list(tmp_path.iterdir()) == []


def test_empty_file_is_rejected_and_removed(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client:
        response = post_file(client, "resume.pdf", b"")

    assert response.status_code == 400
    assert list(tmp_path.iterdir()) == []


def test_oversized_file_is_rejected(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    content = b"%PDF-" + b"x" * MAX_FILE_SIZE_BYTES
    with TestClient(app) as client:
        response = post_file(client, "resume.pdf", content)

    assert response.status_code == 413
    assert list(tmp_path.iterdir()) == []


def test_request_body_limit_is_enforced(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    content = b"x" * (MAX_REQUEST_BODY_BYTES + 1)
    with TestClient(app) as client:
        response = post_file(client, "resume.pdf", content)

    assert response.status_code == 413
    assert list(tmp_path.iterdir()) == []


@pytest.mark.parametrize("token", [None, "wrong-token"])
def test_missing_or_incorrect_token_is_rejected(tmp_path, token):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client:
        response = post_file(client, "resume.pdf", PDF, token=token)

    assert response.status_code == 401
    assert list(tmp_path.iterdir()) == []


def test_clamav_unavailable_fails_closed(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch(
        "app.main.clamav.get_database_version",
        side_effect=clamav.ClamAVError("not exposed"),
    ), patch("app.main.clamav.scan_file") as scan:
        response = post_file(client, "resume.pdf", PDF)

    assert response.status_code == 503
    scan.assert_not_called()
    assert list(tmp_path.iterdir()) == []


def test_scan_timeout_fails_closed(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch_fresh_database(), patch(
        "app.main.clamav.scan_file",
        side_effect=clamav.ClamAVError("timeout"),
    ):
        response = post_file(client, "resume.pdf", PDF)

    assert response.status_code == 503
    assert list(tmp_path.iterdir()) == []


def test_stale_signatures_fail_closed(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch(
        "app.main.clamav.get_fresh_database_version",
        return_value=None,
    ), patch("app.main.clamav.scan_file") as scan:
        response = post_file(client, "resume.pdf", PDF)

    assert response.status_code == 503
    scan.assert_not_called()


def test_signature_change_during_scan_fails_closed(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch(
        "app.main.clamav.get_fresh_database_version",
        side_effect=[FRESH_VERSION, "ClamAV 1.4.3/27935/Mon Nov 23 08:00:01 2026"],
    ), patch(
        "app.main.clamav.scan_file",
        return_value=clamav.ScanResult.CLEAN,
    ):
        response = post_file(client, "resume.pdf", PDF)

    assert response.status_code == 503


def test_health_endpoint_reports_ready_and_unready(tmp_path):
    app = create_app(scanner_settings(tmp_path))
    with TestClient(app) as client, patch(
        "app.main.clamav.is_daemon_ready",
        return_value=True,
    ), patch(
        "app.main.clamav.get_fresh_database_version",
        return_value=FRESH_VERSION,
    ):
        healthy = client.get("/health/")

    assert healthy.status_code == 200
    assert healthy.json() == {
        "status": "ok",
        "ready": True,
        "clamav_available": True,
        "signatures_fresh": True,
    }

    with TestClient(app) as client, patch(
        "app.main.clamav.is_daemon_ready",
        return_value=True,
    ), patch(
        "app.main.clamav.get_fresh_database_version",
        return_value=None,
    ):
        unhealthy = client.get("/health/")

    assert unhealthy.status_code == 503
    assert unhealthy.json()["signatures_fresh"] is False
    assert "path" not in unhealthy.text.lower()
