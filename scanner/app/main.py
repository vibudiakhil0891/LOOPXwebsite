import logging
import tempfile
import zipfile
import zlib
from contextlib import asynccontextmanager
from pathlib import Path, PurePosixPath

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.responses import JSONResponse
from starlette.concurrency import run_in_threadpool

from . import clamav
from .auth import ScanRequestGuardMiddleware
from .config import Settings


logger = logging.getLogger("loopx_scanner")
ALLOWED_EXTENSIONS = {".pdf", ".doc", ".docx"}
MAX_DOCX_UNCOMPRESSED_BYTES = 20 * 1024 * 1024
MAX_DOCX_ENTRIES = 4096


def _file_extension(filename):
    return PurePosixPath((filename or "").replace("\\", "/")).suffix.lower()


def _validate_file(path, extension):
    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Upload a PDF, DOC, or DOCX resume.",
        )
    if path.stat().st_size == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    with path.open("rb") as source:
        signature = source.read(8)

    if extension == ".pdf" and not signature.startswith(b"%PDF-"):
        raise HTTPException(status_code=400, detail="Invalid PDF file.")
    if extension == ".doc" and signature != b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1":
        raise HTTPException(status_code=400, detail="Invalid DOC file.")
    if extension == ".docx":
        try:
            with zipfile.ZipFile(path) as document:
                entries = document.infolist()
                names = {entry.filename for entry in entries}
                uncompressed_size = sum(entry.file_size for entry in entries)
                if (
                    len(entries) > MAX_DOCX_ENTRIES
                    or "[Content_Types].xml" not in names
                    or "word/document.xml" not in names
                    or uncompressed_size > MAX_DOCX_UNCOMPRESSED_BYTES
                    or document.testzip() is not None
                ):
                    raise HTTPException(
                        status_code=400,
                        detail="Invalid DOCX file.",
                    )
        except (
            EOFError,
            NotImplementedError,
            OSError,
            RuntimeError,
            zipfile.BadZipFile,
            zlib.error,
        ):
            raise HTTPException(status_code=400, detail="Invalid DOCX file.") from None


async def _write_upload(upload, extension, settings):
    if upload.size is not None and upload.size > settings.max_file_size_bytes:
        raise HTTPException(
            status_code=413,
            detail="Resume must be 5 MB or smaller.",
        )

    settings.prepare_temp_dir()
    temp_file = tempfile.NamedTemporaryFile(
        mode="wb",
        prefix="resume-",
        suffix=extension,
        dir=settings.temp_dir,
        delete=False,
    )
    temp_path = Path(temp_file.name)
    total_bytes = 0
    upload_complete = False
    try:
        with temp_file:
            while True:
                chunk = await upload.read(64 * 1024)
                if not chunk:
                    break
                total_bytes += len(chunk)
                if total_bytes > settings.max_file_size_bytes:
                    raise HTTPException(
                        status_code=413,
                        detail="Resume must be 5 MB or smaller.",
                    )
                temp_file.write(chunk)
        if total_bytes == 0:
            raise HTTPException(status_code=400, detail="Uploaded file is empty.")
        upload_complete = True
        return temp_path
    finally:
        if not upload_complete:
            try:
                temp_path.unlink(missing_ok=True)
            except OSError:
                logger.error("Could not remove an incomplete scanner upload.")
                raise HTTPException(
                    status_code=503,
                    detail="Malware scanner is temporarily unavailable.",
                ) from None


def create_app(settings=None):
    scanner_settings = settings or Settings.from_env()

    @asynccontextmanager
    async def lifespan(_app):
        scanner_settings.validate()
        scanner_settings.prepare_temp_dir()
        yield

    api = FastAPI(
        title="LoopX Resume Scanner",
        docs_url=None,
        redoc_url=None,
        openapi_url=None,
        lifespan=lifespan,
    )

    @api.get("/health/")
    async def health():
        daemon_available = await run_in_threadpool(
            clamav.is_daemon_ready,
            scanner_settings,
        )
        database_version = None
        if daemon_available:
            database_version = await run_in_threadpool(
                clamav.get_fresh_database_version,
                scanner_settings,
            )
        signatures_fresh = database_version is not None
        ready = daemon_available and signatures_fresh
        result = {
            "status": "ok" if ready else "unavailable",
            "ready": ready,
            "clamav_available": daemon_available,
            "signatures_fresh": signatures_fresh,
        }
        return JSONResponse(result, status_code=200 if ready else 503)

    @api.post("/scan/")
    async def scan(file: UploadFile = File(...)):
        extension = _file_extension(file.filename)
        temp_path = None
        try:
            if extension not in ALLOWED_EXTENSIONS:
                raise HTTPException(
                    status_code=400,
                    detail="Upload a PDF, DOC, or DOCX resume.",
                )

            temp_path = await _write_upload(
                file,
                extension,
                scanner_settings,
            )
            _validate_file(temp_path, extension)

            database_version = await run_in_threadpool(
                clamav.get_fresh_database_version,
                scanner_settings,
            )
            if database_version is None:
                logger.error("ClamAV is unavailable or its signatures are stale.")
                raise HTTPException(
                    status_code=503,
                    detail="Malware scanner is temporarily unavailable.",
                )

            try:
                result = await run_in_threadpool(
                    clamav.scan_file,
                    temp_path,
                    scanner_settings,
                )
            except clamav.ClamAVError:
                logger.exception("ClamAV failed to scan an uploaded resume.")
                raise HTTPException(
                    status_code=503,
                    detail="Malware scanner is temporarily unavailable.",
                ) from None

            if result is clamav.ScanResult.INFECTED:
                return {
                    "clean": False,
                    "infected": True,
                    "status": "infected",
                }
            if result is not clamav.ScanResult.CLEAN:
                logger.error("ClamAV returned an unrecognized scan result.")
                raise HTTPException(
                    status_code=503,
                    detail="Malware scanner is temporarily unavailable.",
                )

            latest_database_version = await run_in_threadpool(
                clamav.get_fresh_database_version,
                scanner_settings,
            )
            if latest_database_version != database_version:
                logger.error(
                    "ClamAV signature data changed or became stale during a scan."
                )
                raise HTTPException(
                    status_code=503,
                    detail="Malware scanner is temporarily unavailable.",
                )
            return {"clean": True, "status": "clean"}
        finally:
            try:
                await file.close()
            finally:
                if temp_path is not None:
                    try:
                        temp_path.unlink(missing_ok=True)
                    except OSError:
                        logger.error("Could not remove a scanner temporary file.")
                        raise HTTPException(
                            status_code=503,
                            detail="Malware scanner is temporarily unavailable.",
                        ) from None

    api.add_middleware(
        ScanRequestGuardMiddleware,
        api_token=scanner_settings.api_token,
        max_request_body_bytes=scanner_settings.max_request_body_bytes,
        max_concurrent_scans=scanner_settings.max_concurrent_scans,
    )
    return api


app = create_app()
