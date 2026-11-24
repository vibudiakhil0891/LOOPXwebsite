import math
import os
from dataclasses import dataclass
from pathlib import Path


MAX_CLAMAV_THREADS = 4
MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024
MAX_REQUEST_BODY_BYTES = MAX_FILE_SIZE_BYTES + 64 * 1024


@dataclass(frozen=True)
class Settings:
    api_token: str
    clamd_host: str
    clamd_port: int
    max_file_size_bytes: int
    max_request_body_bytes: int
    max_concurrent_scans: int
    scan_timeout_seconds: float
    max_signature_age_seconds: float
    temp_dir: Path

    @classmethod
    def from_env(cls):
        try:
            return cls(
                api_token=os.environ.get("SCANNER_API_TOKEN", "").strip(),
                clamd_host=os.environ.get("CLAMD_HOST", "127.0.0.1").strip(),
                clamd_port=int(os.environ.get("CLAMD_PORT", "3310")),
                max_file_size_bytes=int(
                    os.environ.get(
                        "MAX_FILE_SIZE_BYTES",
                        str(MAX_FILE_SIZE_BYTES),
                    )
                ),
                max_request_body_bytes=int(
                    os.environ.get(
                        "MAX_REQUEST_BODY_BYTES",
                        str(MAX_REQUEST_BODY_BYTES),
                    )
                ),
                max_concurrent_scans=int(
                    os.environ.get("MAX_CONCURRENT_SCANS", "4")
                ),
                scan_timeout_seconds=float(
                    os.environ.get("CLAMAV_SCAN_TIMEOUT_SECONDS", "10")
                ),
                max_signature_age_seconds=float(
                    os.environ.get("MAX_SIGNATURE_AGE_SECONDS", "86400")
                ),
                temp_dir=Path(
                    os.environ.get(
                        "SCANNER_TEMP_DIR",
                        "/var/lib/loopx-scanner/tmp",
                    )
                ),
            )
        except ValueError as error:
            raise RuntimeError("Scanner environment configuration is invalid.") from error

    def validate(self):
        if len(self.api_token) < 32:
            raise RuntimeError(
                "SCANNER_API_TOKEN must contain at least 32 characters."
            )
        if self.clamd_host != "127.0.0.1":
            raise RuntimeError("ClamAV must be bound to the local loopback address.")
        if not 1 <= self.clamd_port <= 65535:
            raise RuntimeError("CLAMD_PORT is invalid.")
        if self.max_file_size_bytes != MAX_FILE_SIZE_BYTES:
            raise RuntimeError("MAX_FILE_SIZE_BYTES must remain 5242880.")
        if self.max_request_body_bytes != MAX_REQUEST_BODY_BYTES:
            raise RuntimeError(
                f"MAX_REQUEST_BODY_BYTES must remain {MAX_REQUEST_BODY_BYTES}."
            )
        if not 1 <= self.max_concurrent_scans <= MAX_CLAMAV_THREADS:
            raise RuntimeError(
                f"MAX_CONCURRENT_SCANS must be between 1 and {MAX_CLAMAV_THREADS}."
            )
        if (
            not math.isfinite(self.scan_timeout_seconds)
            or self.scan_timeout_seconds <= 0
            or self.scan_timeout_seconds > 60
        ):
            raise RuntimeError(
                "CLAMAV_SCAN_TIMEOUT_SECONDS must be between 0 and 60."
            )
        if (
            not math.isfinite(self.max_signature_age_seconds)
            or self.max_signature_age_seconds <= 0
        ):
            raise RuntimeError("MAX_SIGNATURE_AGE_SECONDS must be positive.")
        if not self.temp_dir.is_absolute():
            raise RuntimeError("SCANNER_TEMP_DIR must be an absolute path.")

    def prepare_temp_dir(self):
        if self.temp_dir.is_symlink():
            raise RuntimeError("SCANNER_TEMP_DIR must not be a symbolic link.")
        self.temp_dir.mkdir(mode=0o700, parents=True, exist_ok=True)
        if not self.temp_dir.is_dir():
            raise RuntimeError("SCANNER_TEMP_DIR is not a directory.")
        if os.name == "posix":
            self.temp_dir.chmod(0o700)
