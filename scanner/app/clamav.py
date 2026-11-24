import socket
import struct
from datetime import datetime, timedelta, timezone
from enum import Enum
from pathlib import Path


CHUNK_SIZE_BYTES = 64 * 1024
MAX_RESPONSE_BYTES = 4096
VERSION_DATE_FORMAT = "%a %b %d %H:%M:%S %Y"


class ClamAVError(Exception):
    pass


class ScanResult(Enum):
    CLEAN = "clean"
    INFECTED = "infected"


def _command(command, settings, timeout_seconds=2):
    try:
        with socket.create_connection(
            (settings.clamd_host, settings.clamd_port),
            timeout=timeout_seconds,
        ) as connection:
            connection.settimeout(timeout_seconds)
            connection.sendall(f"z{command}\0".encode("ascii"))
            response = bytearray()
            while b"\0" not in response:
                chunk = connection.recv(256)
                if not chunk:
                    raise ClamAVError("ClamAV closed the command connection.")
                response.extend(chunk)
                if len(response) > MAX_RESPONSE_BYTES:
                    raise ClamAVError("ClamAV returned an oversized response.")
        return bytes(response).split(b"\0", 1)[0].decode("utf-8")
    except (OSError, UnicodeDecodeError) as error:
        raise ClamAVError("Could not communicate with ClamAV.") from error


def is_daemon_ready(settings):
    try:
        return _command("PING", settings) == "PONG"
    except ClamAVError:
        return False


def get_database_version(settings):
    version = _command("VERSION", settings)
    if not version.startswith("ClamAV ") or "/" not in version:
        raise ClamAVError("ClamAV did not report a loaded signature database.")
    return version


def signature_database_time(version):
    try:
        return datetime.strptime(
            version.rsplit("/", 1)[1],
            VERSION_DATE_FORMAT,
        ).replace(tzinfo=timezone.utc)
    except (IndexError, ValueError) as error:
        raise ClamAVError(
            "ClamAV returned an invalid signature database version."
        ) from error


def get_fresh_database_version(settings, now=None):
    try:
        version = get_database_version(settings)
        database_time = signature_database_time(version)
    except ClamAVError:
        return None

    current_time = now or datetime.now(timezone.utc)
    age = current_time - database_time
    if age < timedelta(minutes=-5) or age.total_seconds() > (
        settings.max_signature_age_seconds
    ):
        return None
    return version


def scan_file(file_path, settings):
    bytes_scanned = 0
    try:
        with socket.create_connection(
            (settings.clamd_host, settings.clamd_port),
            timeout=settings.scan_timeout_seconds,
        ) as connection:
            connection.settimeout(settings.scan_timeout_seconds)
            connection.sendall(b"zINSTREAM\0")

            with Path(file_path).open("rb") as source:
                while True:
                    chunk = source.read(CHUNK_SIZE_BYTES)
                    if not chunk:
                        break
                    bytes_scanned += len(chunk)
                    if bytes_scanned > settings.max_file_size_bytes:
                        raise ClamAVError("File exceeded the scan size limit.")
                    connection.sendall(struct.pack("!I", len(chunk)))
                    connection.sendall(chunk)

            connection.sendall(struct.pack("!I", 0))
            response = bytearray()
            while b"\0" not in response:
                chunk = connection.recv(512)
                if not chunk:
                    raise ClamAVError("ClamAV closed the scan connection.")
                response.extend(chunk)
                if len(response) > MAX_RESPONSE_BYTES:
                    raise ClamAVError("ClamAV returned an oversized response.")
        result = bytes(response).split(b"\0", 1)[0].decode("utf-8")
    except ClamAVError:
        raise
    except (OSError, UnicodeDecodeError) as error:
        raise ClamAVError("ClamAV could not complete the scan.") from error

    if result.endswith(" OK"):
        return ScanResult.CLEAN
    if result.endswith(" FOUND"):
        return ScanResult.INFECTED
    raise ClamAVError("ClamAV did not return a definitive scan result.")
