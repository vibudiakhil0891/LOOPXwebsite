import hmac
import threading

from starlette.responses import JSONResponse


class ScanRequestGuardMiddleware:
    def __init__(
        self,
        app,
        api_token,
        max_request_body_bytes,
        max_concurrent_scans,
    ):
        self.app = app
        self.api_token = api_token.encode("utf-8")
        self.max_request_body_bytes = max_request_body_bytes
        self.scan_slots = threading.BoundedSemaphore(max_concurrent_scans)

    async def __call__(self, scope, receive, send):
        if (
            scope["type"] != "http"
            or scope.get("method") != "POST"
            or scope.get("path") != "/scan/"
        ):
            await self.app(scope, receive, send)
            return

        headers = scope.get("headers", [])
        authorization_values = [
            value for name, value in headers if name.lower() == b"authorization"
        ]
        if len(authorization_values) != 1 or not self._authorized(
            authorization_values[0]
        ):
            response = JSONResponse(
                {"detail": "A valid Bearer token is required."},
                status_code=401,
                headers={"WWW-Authenticate": "Bearer", "Connection": "close"},
            )
            await response(scope, receive, send)
            return

        content_lengths = [
            value for name, value in headers if name.lower() == b"content-length"
        ]
        if len(content_lengths) > 1:
            await self._json_error(scope, receive, send, 400, "Invalid Content-Length.")
            return
        if content_lengths:
            try:
                declared_length = int(content_lengths[0])
            except ValueError:
                await self._json_error(
                    scope,
                    receive,
                    send,
                    400,
                    "Invalid Content-Length.",
                )
                return
            if declared_length < 0:
                await self._json_error(
                    scope,
                    receive,
                    send,
                    400,
                    "Invalid Content-Length.",
                )
                return
            if declared_length > self.max_request_body_bytes:
                await self._json_error(
                    scope,
                    receive,
                    send,
                    413,
                    "Request body exceeds the allowed size.",
                )
                return

        if not self.scan_slots.acquire(blocking=False):
            await self._json_error(
                scope,
                receive,
                send,
                503,
                "Scanner is at capacity. Please retry shortly.",
                headers={"Retry-After": "5"},
            )
            return

        try:
            body_chunks = []
            received_bytes = 0
            while True:
                message = await receive()
                if message["type"] == "http.disconnect":
                    return
                if message["type"] != "http.request":
                    continue
                chunk = message.get("body", b"")
                received_bytes += len(chunk)
                if received_bytes > self.max_request_body_bytes:
                    await self._json_error(
                        scope,
                        receive,
                        send,
                        413,
                        "Request body exceeds the allowed size.",
                    )
                    return
                body_chunks.append(chunk)
                if not message.get("more_body", False):
                    break

            chunk_index = 0

            async def replay_body():
                nonlocal chunk_index
                if chunk_index < len(body_chunks):
                    chunk = body_chunks[chunk_index]
                    chunk_index += 1
                    return {
                        "type": "http.request",
                        "body": chunk,
                        "more_body": chunk_index < len(body_chunks),
                    }
                return await receive()

            await self.app(scope, replay_body, send)
        finally:
            self.scan_slots.release()

    def _authorized(self, authorization):
        scheme, separator, supplied_token = authorization.partition(b" ")
        return (
            bool(self.api_token)
            and bool(separator)
            and scheme.lower() == b"bearer"
            and hmac.compare_digest(supplied_token.strip(), self.api_token)
        )

    @staticmethod
    async def _json_error(scope, receive, send, status_code, detail, headers=None):
        response_headers = {"Connection": "close"}
        if headers:
            response_headers.update(headers)
        response = JSONResponse(
            {"detail": detail},
            status_code=status_code,
            headers=response_headers,
        )
        await response(scope, receive, send)
