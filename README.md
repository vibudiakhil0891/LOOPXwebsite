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

Resume submissions always require an HTTPS scanner, including when
`DEBUG=True`. Set `RESUME_SCANNER_URL` and `RESUME_SCANNER_TOKEN` from
`backend/.env.example`; submissions fail closed if scanning is not configured.

## API routes

- `POST /api/contact/`
- `POST /api/internship-applications/`
- `POST /api/ai/chat/`

## Production environment

For production, set `DEBUG=False`, `SECRET_KEY`, `ALLOWED_HOSTS`,
`CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, and `DATABASE_URL`.
Configure SMTP with `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`,
`EMAIL_HOST_PASSWORD`, `EMAIL_USE_TLS`, `EMAIL_USE_SSL`,
`EMAIL_TIMEOUT`, and `DEFAULT_FROM_EMAIL`.

Resume uploads are checked for a valid PDF, DOC, or DOCX file and a 5 MB size
limit. In all environments, uploads are accepted only after an authenticated
HTTPS malware scanner configured with `RESUME_SCANNER_URL` and
`RESUME_SCANNER_TOKEN` confirms the file is clean. Uploads fail closed if the
scanner is missing, unavailable, or returns an invalid or non-clean result.

The native Ubuntu FastAPI/ClamAV service and its deployment guide are in
[scanner/README.md](./scanner/README.md). The scanner is separate from the
Render-hosted Django API and uses no Docker.

### Render Django service

For the existing Render Web Service, use the `backend` directory as its root:

- Build command: `pip install -r requirements.txt && python manage.py collectstatic --no-input`
- Pre-deploy command: `python manage.py migrate --no-input` (or run this as a one-off task if pre-deploy commands are unavailable).
- Start command: `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT`

Configure the required production variables in the Render dashboard, including
`SECRET_KEY`, `DEBUG=False`, `ALLOWED_HOSTS`, `DATABASE_URL`,
`CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, `RESUME_SCANNER_URL`, and
`RESUME_SCANNER_TOKEN`. Store resumes on an attached persistent disk and set
`MEDIA_ROOT` to that disk's mount path. Do not serve the disk as a public static
directory.

### Vercel frontend

Use the repository root as the Vercel project root, `npm run build` as the build
command, and `dist` as the output directory. The production API defaults to
`https://loopxwebsite.onrender.com`; if `VITE_API_BASE_URL` is set in Vercel,
it must be that HTTPS API origin. The local `.env.example` value is only for
development and must not be copied to Vercel.
