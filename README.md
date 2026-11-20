# LOOPX Technologies

React, Vite, and Django application for LOOPX Technologies.

## Frontend

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `VITE_API_BASE_URL` in `.env.local` to the Django API origin. The local
default is `http://127.0.0.1:8000`; production defaults to the deployed API.

Useful commands:

```powershell
npm run build
npm run lint
npm run preview
```

## Django backend

```powershell
Set-Location backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Set the backend environment before running Django:

```powershell
$env:SECRET_KEY = (python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())")
$env:DEBUG = "True"
$env:ALLOWED_HOSTS = "127.0.0.1,localhost"
python manage.py migrate
python manage.py runserver
```

`SECRET_KEY` is required. `DEBUG` defaults to `False`; do not enable it in
production. Production deployments should configure `ALLOWED_HOSTS`,
`CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, `DATABASE_URL`,
`GEMINI_API_KEY`, and persistent `MEDIA_ROOT` as applicable. Configure HTTPS
and SMTP credentials in the deployment environment; do not commit secrets or
application backups.

## API routes

- `POST /api/contact/`
- `POST /api/quotes/`
- `POST /api/internship-applications/`
- `POST /api/ai/chat/`

## Production environment

For production, set `DEBUG=False`, `SECRET_KEY`, `ALLOWED_HOSTS`,
`CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, and `DATABASE_URL`.
Configure SMTP with `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`,
`EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`, `EMAIL_USE_SSL`,
`EMAIL_TIMEOUT`, and `DEFAULT_FROM_EMAIL`.

Resume uploads require `RESUME_SCANNER_URL` and normally
`RESUME_SCANNER_TOKEN` in production. The scanner endpoint must accept a
multipart `file` field and return JSON containing `status: "clean"` or
`clean: true`. `infected: true`, `malicious: true`, or a malicious status
rejects the upload.
