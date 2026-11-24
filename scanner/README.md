# LoopX native resume scanner

This service runs FastAPI and the Ubuntu-packaged ClamAV daemon on a separate
Ubuntu VM. It does not use Docker, containers, WSL, or a Render scanner
service. Django remains on Render and calls this service over HTTPS.

The scanner implements Django's existing contract:

- `POST /scan/` with a multipart `file` field.
- `Authorization: Bearer <RESUME_SCANNER_TOKEN>`.
- A clean result is exactly `{"clean": true, "status": "clean"}`.
- An infected result is exactly
  `{"clean": false, "infected": true, "status": "infected"}`.
- A non-clean, unavailable, stale, timed-out, or indeterminate scan is never
  reported as clean.
- `GET /health/` reports only readiness booleans, not secrets or file paths.

## Requirements

- Ubuntu 22.04 or 24.04 on a separately managed VM.
- A DNS name such as `scanner.example.com` pointing to the VM.
- Inbound TCP 80/443 for Nginx and certificate issuance, and SSH restricted to
  administrator addresses.
- Enough memory and disk for ClamAV and its signature database; size the VM
  for the expected upload rate and verify it under load.

The scanner listens on `127.0.0.1:8000`; ClamAV listens on
`127.0.0.1:3310`. Neither port is exposed publicly. Only Nginx serves the
public HTTPS API.

## 1. Update Ubuntu and install native packages

Run these commands **on the Ubuntu scanner VM**, not in Windows CMD, WSL, or
the Render dashboard:

```bash
sudo apt update
sudo apt full-upgrade -y
sudo apt install -y \
  python3 python3-venv python3-pip \
  clamav clamav-daemon clamav-freshclam \
  nginx certbot python3-certbot-nginx \
  ufw curl
```

If Ubuntu installed a new kernel, reboot before continuing.

## 2. Create the service account and install the application

Deploy only the `scanner/` directory to `/opt/loopx-scanner` using your normal
Git or secure file-deployment process. Do not copy production secrets into the
repository.

```bash
sudo adduser --system --group \
  --home /opt/loopx-scanner \
  --shell /usr/sbin/nologin loopx-scanner

sudo install -d -o loopx-scanner -g loopx-scanner -m 0750 \
  /opt/loopx-scanner \
  /var/lib/loopx-scanner \
  /var/lib/loopx-scanner/tmp

sudo chown -R loopx-scanner:loopx-scanner /opt/loopx-scanner
sudo -u loopx-scanner python3 -m venv /opt/loopx-scanner/.venv
sudo -u loopx-scanner \
  /opt/loopx-scanner/.venv/bin/pip install \
  -r /opt/loopx-scanner/requirements.txt
```

To run the automated tests on the VM or a development machine:

```bash
cd /opt/loopx-scanner
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
pytest -q
```

## 3. Configure ClamAV and FreshClam

Edit the package configuration files:

```bash
sudoedit /etc/clamav/clamd.conf
sudoedit /etc/clamav/freshclam.conf
```

In `/etc/clamav/clamd.conf`, ensure the active settings include:

```text
DatabaseDirectory /var/lib/clamav
User clamav
TCPSocket 3310
TCPAddr 127.0.0.1
MaxThreads 4
MaxQueue 16
StreamMaxLength 6M
MaxFileSize 10M
MaxScanSize 20M
ReadTimeout 60
```

Keep the `Example` directive commented out. Do not set `TCPAddr 0.0.0.0` and do
not open port 3310 in the firewall.

In `/etc/clamav/freshclam.conf`, ensure these settings are active:

```text
DatabaseDirectory /var/lib/clamav
DatabaseOwner clamav
Checks 12
NotifyClamd /etc/clamav/clamd.conf
```

The packaged FreshClam service checks for updates regularly and notifies
ClamAV to reload updated signatures. Download the initial database before
starting the daemon:

```bash
sudo systemctl stop clamav-freshclam.service
sudo freshclam
sudo systemctl enable --now clamav-daemon.service
sudo systemctl enable --now clamav-freshclam.service
sudo systemctl status clamav-daemon.service clamav-freshclam.service
```

The API reads the loaded ClamAV database timestamp from `VERSION`. Health and
scanning fail closed if the daemon does not answer or signatures are older
than `MAX_SIGNATURE_AGE_SECONDS` (default 24 hours).

## 4. Configure the scanner environment

Generate a random token locally on the VM or another trusted administrator
machine. Do not paste it into source control, support tickets, or chat:

```bash
python3 -c 'import secrets; print(secrets.token_urlsafe(32))'
```

Create a protected environment file:

```bash
sudo install -d -o root -g loopx-scanner -m 0750 /etc/loopx-scanner
sudo install -o root -g loopx-scanner -m 0640 \
  /opt/loopx-scanner/.env.example \
  /etc/loopx-scanner/scanner.env
sudoedit /etc/loopx-scanner/scanner.env
```

Set `SCANNER_API_TOKEN` to the generated token. The remaining defaults are:

| Variable | Default | Purpose |
|---|---:|---|
| `SCANNER_API_TOKEN` | Required | Shared bearer token; at least 32 characters |
| `CLAMD_HOST` | `127.0.0.1` | Must remain loopback-only |
| `CLAMD_PORT` | `3310` | ClamAV daemon port; do not expose externally |
| `MAX_FILE_SIZE_BYTES` | `5242880` | Django-compatible 5 MiB file limit |
| `MAX_REQUEST_BODY_BYTES` | `5308416` | File limit plus multipart overhead |
| `MAX_CONCURRENT_SCANS` | `4` | Must be between 1 and 4 |
| `CLAMAV_SCAN_TIMEOUT_SECONDS` | `10` | Per-scan ClamAV timeout |
| `MAX_SIGNATURE_AGE_SECONDS` | `86400` | Oldest accepted loaded database age |
| `SCANNER_TEMP_DIR` | `/var/lib/loopx-scanner/tmp` | Private temporary upload directory |

Protect and verify the file:

```bash
sudo chown root:loopx-scanner /etc/loopx-scanner/scanner.env
sudo chmod 0640 /etc/loopx-scanner/scanner.env
sudo -u loopx-scanner test -r /etc/loopx-scanner/scanner.env
```

## 5. Start the FastAPI systemd service

Install the included unit:

```bash
sudo install -o root -g root -m 0644 \
  /opt/loopx-scanner/systemd/loopx-scanner.service \
  /etc/systemd/system/loopx-scanner.service
sudo systemctl daemon-reload
sudo systemctl enable --now loopx-scanner.service
sudo systemctl status loopx-scanner.service
sudo journalctl -u loopx-scanner.service -n 50 --no-pager
```

The service runs one Uvicorn worker as `loopx-scanner`, restarts on failure,
has a restrictive systemd sandbox, and disables Uvicorn access logs to avoid
unnecessary request logging. Nginx applies the external per-IP rate limit.

## 6. Configure Nginx and HTTPS

First, create a DNS `A` record for `scanner.example.com` pointing to the VM's
public IP. Replace the example hostname in the included Nginx file:

```bash
sudo install -o root -g root -m 0644 \
  /opt/loopx-scanner/nginx/loopx-scanner.conf \
  /etc/nginx/sites-available/loopx-scanner
sudo sed -i 's/scanner\.example\.com/scanner.your-domain.example/' \
  /etc/nginx/sites-available/loopx-scanner
sudo ln -s /etc/nginx/sites-available/loopx-scanner \
  /etc/nginx/sites-enabled/loopx-scanner
sudo nginx -t
sudo systemctl enable --now nginx
sudo systemctl reload nginx
```

Issue a Let's Encrypt certificate and let Certbot configure HTTPS and the
HTTP-to-HTTPS redirect:

```bash
sudo certbot --nginx \
  --redirect \
  --agree-tos \
  --email admin@your-domain.example \
  -d scanner.your-domain.example
sudo certbot renew --dry-run
```

The Django client calls the HTTPS hostname. TLS is verified by Python's
default HTTPS client. The bearer token is sent only in the Authorization
header. Do not use the VM's raw HTTP address in Render.

## 7. Configure the firewall

Replace the SSH example with an administrator-only source CIDR when possible.
Do not allow inbound ports 8000 or 3310:

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from ADMIN_PUBLIC_IP/32 to any port 22 proto tcp
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status verbose
sudo ss -ltnp
```

The expected public listeners are 80/443. Uvicorn and ClamAV must show
loopback-only listeners. If the VM provider has a network firewall, apply the
same ingress policy there.

## 8. Test health and scanning

On the VM, verify the local API and ClamAV services:

```bash
curl --fail http://127.0.0.1:8000/health/
sudo systemctl is-active clamav-daemon clamav-freshclam loopx-scanner nginx
```

From an administrator workstation, test the public HTTPS health endpoint:

```bash
curl --fail https://scanner.your-domain.example/health/
```

To test `/scan/`, set the token in a private shell variable (do not put the
literal token in shell history), then upload a known-good PDF:

```bash
read -rsp 'Scanner token: ' SCANNER_TOKEN
echo
curl --fail-with-body \
  -H "Authorization: Bearer ${SCANNER_TOKEN}" \
  -F "file=@known-good.pdf;type=application/pdf" \
  https://scanner.your-domain.example/scan/
unset SCANNER_TOKEN
```

For a harmless antivirus integration test, create the standard EICAR test
signature embedded in a PDF-like file and verify that the API returns
`status: "infected"` (never `clean`):

```bash
printf '%%PDF-1.7\nX5O!P%%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*\n' \
  > /tmp/loopx-eicar-test.pdf
read -rsp 'Scanner token: ' SCANNER_TOKEN
echo
curl --fail-with-body \
  -H "Authorization: Bearer ${SCANNER_TOKEN}" \
  -F "file=@/tmp/loopx-eicar-test.pdf;type=application/pdf" \
  https://scanner.your-domain.example/scan/
unset SCANNER_TOKEN
rm -f /tmp/loopx-eicar-test.pdf
```

Do not use a real malware sample. The EICAR file is a standard harmless test
signature. If the result is anything other than infected, stop and investigate
before accepting uploads.

## 9. Configure Django on Render

In the existing Django Web Service's Environment page, set:

```text
DEBUG=False
RESUME_SCANNER_URL=https://scanner.your-domain.example/scan/
RESUME_SCANNER_TOKEN=<the same token configured as SCANNER_API_TOKEN>
RESUME_SCANNER_TIMEOUT=15
```

Use Render's secret environment-variable field for the token. Do not commit
the value or put it in `VITE_*` variables. Keep the existing database,
`SECRET_KEY`, CORS/CSRF, Gemini, email, and persistent `MEDIA_ROOT` settings
unchanged. The frontend continues to submit resumes to Django; it does not
call the scanner directly.

Confirm the API service has outbound HTTPS access to the VM and that the VM's
firewall permits HTTPS. Django rejects HTTP scanner URLs and fails closed if
the scanner is absent, unavailable, malformed, timed out, or does not return
both `clean: true` and `status: "clean"`.

## Tests

From this directory, install development dependencies and run the mocked
suite:

```bash
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
pytest -q
```

The automated tests use a fake local ClamAV protocol server and mocks. They do
not need the ClamAV daemon, the internet, or a production scanner token. The
real EICAR check above validates the installed daemon, loaded signatures,
FastAPI, Nginx, HTTPS, and Django-compatible response together.

## Operations

- Monitor `systemctl status clamav-daemon clamav-freshclam loopx-scanner nginx`
  and `journalctl -u loopx-scanner -u clamav-daemon -u clamav-freshclam`.
- Alert if `/health/` returns 503; Django will reject uploads in that state.
- Keep Ubuntu and Python dependencies patched; rerun tests before deploying.
- Rotate the same token in both the scanner environment file and Render.
- Never expose port 3310 or serve uploaded resumes from the scanner VM.
- Back up Django resume storage separately. Scanner temporary files are
  deleted after each request and are not backups.
