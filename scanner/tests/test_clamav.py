import socket
import struct
import threading
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

from app import clamav
from app.config import MAX_FILE_SIZE_BYTES, MAX_REQUEST_BODY_BYTES, Settings


def scanner_settings(port):
    return Settings(
        api_token="test-token-" + "x" * 32,
        clamd_host="127.0.0.1",
        clamd_port=port,
        max_file_size_bytes=MAX_FILE_SIZE_BYTES,
        max_request_body_bytes=MAX_REQUEST_BODY_BYTES,
        max_concurrent_scans=4,
        scan_timeout_seconds=2,
        max_signature_age_seconds=86400,
        temp_dir=Path("."),
    )


def read_exact(connection, length):
    data = bytearray()
    while len(data) < length:
        chunk = connection.recv(length - len(data))
        if not chunk:
            raise AssertionError("Client closed the ClamAV protocol connection.")
        data.extend(chunk)
    return bytes(data)


def start_fake_clamd(response):
    listener = socket.socket()
    listener.bind(("127.0.0.1", 0))
    listener.listen(1)
    port = listener.getsockname()[1]
    received = bytearray()

    def serve():
        with listener:
            connection, _ = listener.accept()
            with connection:
                command = bytearray()
                while not command.endswith(b"\0"):
                    command.extend(connection.recv(1))
                assert command == b"zINSTREAM\0"
                while True:
                    size = struct.unpack("!I", read_exact(connection, 4))[0]
                    if size == 0:
                        break
                    received.extend(read_exact(connection, size))
                connection.sendall(response + b"\0")

    thread = threading.Thread(target=serve, daemon=True)
    thread.start()
    return port, thread, received


@pytest.mark.parametrize(
    ("response", "expected"),
    [
        (b"stream: OK", clamav.ScanResult.CLEAN),
        (b"stream: Eicar-Test-Signature FOUND", clamav.ScanResult.INFECTED),
    ],
)
def test_instream_protocol_maps_only_definitive_results(tmp_path, response, expected):
    port, thread, received = start_fake_clamd(response)
    file_path = tmp_path / "resume.pdf"
    file_path.write_bytes(b"%PDF-1.7\nprotocol test")

    result = clamav.scan_file(file_path, scanner_settings(port))

    thread.join(timeout=2)
    assert not thread.is_alive()
    assert received == file_path.read_bytes()
    assert result is expected


def test_indeterminate_clamd_result_is_an_error(tmp_path):
    port, thread, _received = start_fake_clamd(b"stream: ERROR")
    file_path = tmp_path / "resume.pdf"
    file_path.write_bytes(b"%PDF-1.7\nprotocol test")

    with pytest.raises(clamav.ClamAVError):
        clamav.scan_file(file_path, scanner_settings(port))

    thread.join(timeout=2)
    assert not thread.is_alive()


def test_signature_database_date_is_checked_for_staleness():
    version = "ClamAV 1.4.3/27934/Mon Nov 23 08:00:00 2026"
    now = datetime(2026, 11, 23, 12, 0, tzinfo=timezone.utc)
    assert clamav.signature_database_time(version) == datetime(
        2026,
        11,
        23,
        8,
        0,
        tzinfo=timezone.utc,
    )

    stale = "ClamAV 1.4.3/1/Mon Nov 20 08:00:00 2026"
    timestamp = clamav.signature_database_time(stale)
    assert now - timestamp > timedelta(days=1)


def test_invalid_signature_date_fails_closed():
    with pytest.raises(clamav.ClamAVError):
        clamav.signature_database_time("ClamAV 1.4.3/1/not-a-date")


def test_freshness_check_rejects_old_loaded_database(monkeypatch):
    settings = scanner_settings(3310)
    monkeypatch.setattr(
        clamav,
        "get_database_version",
        lambda _settings: "ClamAV 1.4.3/1/Mon Nov 20 08:00:00 2026",
    )
    now = datetime(2026, 11, 23, 12, 0, tzinfo=timezone.utc)

    assert clamav.get_fresh_database_version(settings, now=now) is None
