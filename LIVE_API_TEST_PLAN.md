# LOOPX live API test plan

Do not run this plan against production until LOOPX authorizes test submissions.
Do not submit fake applications or trigger real customer emails without
explicit permission.

## Required environment

Set `VITE_API_BASE_URL` to the backend origin for frontend testing. Set
`SECRET_KEY`, `DEBUG=False`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`,
`CSRF_TRUSTED_ORIGINS`, `DATABASE_URL`, and `GEMINI_API_KEY` on the backend.
For production email testing, configure the SMTP variables from
`backend/.env.example`. Resume testing requires `MEDIA_ROOT`,
`RESUME_SCANNER_URL`, and `RESUME_SCANNER_TOKEN`.

## API endpoints

- `POST /api/contact/`
- `POST /api/internship-applications/`
- `POST /api/ai/chat/`

## Manual checklist

1. Contact: submit a clearly labelled internal-test record from a browser.
   Verify HTTP 201, validation of an invalid email, and throttle behavior.
2. Internship: submit a staging-only record with one PDF and one invalid file.
   Verify invalid file content rejection, the 5 MB limit, and scanner
   acceptance/rejection behavior. Remove test records and files afterward.
3. AI: verify a normal internal prompt returns 200 and an empty or oversized
   message returns an error.
4. Email: only with permission, send one test email to the authorized mailbox.
   Verify the From address, TLS connection, delivery, and no credential leakage
   in logs or browser responses.
6. Admin: verify uploaded resumes are visible only to authenticated admins and
   that production does not expose `/media/` through a public static route.
