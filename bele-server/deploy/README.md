# Bele Django marketing website

The marketing profile serves the pages, legal notices, sitemap and static files from `bele-server`. It uses SQLite and serves the website's checked-in CSS, JavaScript, images and video. Its public routes are defined in `project.marketing_urls`.

The website is available immediately and closes at **00:00 on 6 January 2027, Johannesburg time (UTC+02:00)**. It returns HTTP 503 for new requests after the cutoff or while manually blocked, including requests for static assets. The service continues running to return that response.

## Run locally on Windows

From the repository root, using Python 3.12 or newer:

```powershell
cd bele-server
python -m venv .venv-marketing
$python = '.\.venv-marketing\Scripts\python.exe'
$django = '--settings=project.marketing_settings'
& $python -m pip install -r requirements-marketing.txt
& $python src/manage.py collectstatic --noinput $django
& $python src/manage.py migrate $django
& $python src/manage.py seed_legal_pages --domain 127.0.0.1:8000 $django
& $python src/manage.py runserver 127.0.0.1:8000 --nostatic $django
```

Open `http://127.0.0.1:8000/`. In a second PowerShell window opened in `bele-server`, run the following commands individually to check or change availability:

```powershell
.\.venv-marketing\Scripts\python.exe src/manage.py marketing_site status --settings=project.marketing_settings
.\.venv-marketing\Scripts\python.exe src/manage.py marketing_site block --settings=project.marketing_settings
.\.venv-marketing\Scripts\python.exe src/manage.py marketing_site unblock --settings=project.marketing_settings
```

The commands take effect on the next request. To reopen after the cutoff, set a future `MARKETING_SITE_UNTIL` with a UTC offset in `src/.env.marketing`, restart Django and run `unblock`. If you also change `MARKETING_STATE_DIR`, run the setup commands again against the new directory.

## Deploy on the Hostinger Ubuntu VPS

The example uses `/opt/bele-website/bele-server`, a dedicated `bele-marketing` service account and Caddy in front of Gunicorn. Run the server commands from an account with `sudo` access. Check for existing listeners before configuring the proxy.

```bash
sudo ss -ltnp '( sport = :80 or sport = :443 or sport = :8100 )'
```

If a web server already manages ports 80 or 443, add a virtual host there for `beletechno.com` and `www.beletechno.com`. Proxy all paths to `127.0.0.1:8100`, keep the original `Host` and set `X-Forwarded-Proto` from the scheme received by the proxy. On a VPS with those ports free, use the Caddy configuration below. If port 8100 is occupied, change it in both the Gunicorn unit and the proxy configuration.

### Copy and initialize the backend

From PowerShell at the workspace root, package the tracked and unignored backend files, then upload to the administrator account for the VPS. Replace `root` if you use a different account. The archive contains `bele-server` only.

```powershell
$bundle = Join-Path $env:TEMP 'bele-marketing.tar.gz'
git ls-files --cached --others --exclude-standard -- bele-server | tar.exe -czf $bundle -T -
scp $bundle root@2.24.139.229:/tmp/bele-marketing.tar.gz
```

On the VPS, run the following commands to set up a new deployment. The environment file is created once and kept across code updates.

```bash
sudo apt update
sudo apt install -y python3-venv
id -u bele-marketing >/dev/null 2>&1 || sudo useradd --system --user-group --home-dir /var/lib/bele-marketing --shell /usr/sbin/nologin bele-marketing
sudo install -d -m 0755 /opt/bele-website
sudo tar --no-same-owner --no-same-permissions -xzf /tmp/bele-marketing.tar.gz -C /opt/bele-website
cd /opt/bele-website/bele-server
sudo python3 -m venv .venv-marketing
sudo .venv-marketing/bin/python -m pip install -r requirements-marketing.txt
sudo install -d -o bele-marketing -g bele-marketing -m 0750 /var/lib/bele-marketing
sudo install -o root -g bele-marketing -m 0640 deploy/marketing.env.example src/.env.marketing
sudo .venv-marketing/bin/python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
sudoedit src/.env.marketing
```

Set `MARKETING_SECRET_KEY` to the generated value in single quotes. To enable the enquiry and consultation forms, set the optional SMTP credentials in the same file. Set `MARKETING_FROM_EMAIL` to an address your SMTP account can send from. Without SMTP settings, visitors see the existing email and phone links on the contact page.

```bash
sudo -u bele-marketing .venv-marketing/bin/python src/manage.py migrate --noinput --settings=project.marketing_settings
sudo -u bele-marketing .venv-marketing/bin/python src/manage.py seed_legal_pages --domain beletechno.com --settings=project.marketing_settings
sudo -u bele-marketing .venv-marketing/bin/python src/manage.py collectstatic --noinput --settings=project.marketing_settings
sudo install -m 0644 deploy/bele-marketing.service /etc/systemd/system/bele-marketing.service
sudo systemctl daemon-reload
sudo systemctl enable --now bele-marketing
curl --fail -H 'Host: beletechno.com' -H 'X-Forwarded-Proto: https' http://127.0.0.1:8100/status/
```

### Connect the domain

Install Caddy using its Ubuntu package instructions if you are using it as the proxy. Allow inbound TCP ports 80 and 443 in the VPS firewall and, if configured, the Hostinger network firewall. Add the contents of `deploy/marketing.caddy` to the Caddyfile and validate it before reloading. Caddy provisions HTTPS once the domains point to this VPS. [Caddy installation](https://caddyserver.com/docs/install#debian-ubuntu-raspbian) · [Automatic HTTPS](https://caddyserver.com/docs/automatic-https)

```bash
sudoedit /etc/caddy/Caddyfile
sudo caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
sudo systemctl reload caddy
```

In Squarespace DNS, replace the existing `A` record for `@` from `2.24.128.87` with `2.24.139.229`. Keep the `www` CNAME pointing to `beletechno.com`, and preserve the mail and verification records and the `app` forwarding rule. The current `A` record has a four-hour TTL, so cached lookups may continue using the old address until they expire.

```bash
curl --fail --head https://beletechno.com/
curl --fail --head https://beletechno.com/static/css/website.css
curl --fail --head --location https://www.beletechno.com/
```

### Control access on the VPS

Run these commands individually from `/opt/bele-website/bele-server`:

```bash
sudo -u bele-marketing .venv-marketing/bin/python src/manage.py marketing_site status --settings=project.marketing_settings
sudo -u bele-marketing .venv-marketing/bin/python src/manage.py marketing_site block --settings=project.marketing_settings
sudo -u bele-marketing .venv-marketing/bin/python src/manage.py marketing_site unblock --settings=project.marketing_settings
```

The manual block survives a restart. `unblock` clears that block and still respects the cutoff. To reopen after the cutoff, set a future `MARKETING_SITE_UNTIL` in `src/.env.marketing`, run `sudo systemctl restart bele-marketing` and run `unblock`. To take the Django process offline, run `sudo systemctl stop bele-marketing`.
