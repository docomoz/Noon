# Noon VPS deployment (`noonsound.com` + `/stats`)

This bundle serves the static `site/` web mixer together with the password-protected `/stats` Google Analytics 4 dashboard on an Ubuntu VPS behind Caddy (`127.0.0.1:4175`).

## Automatic deploy

Pushing changes under `site/` or `web/` to `main` triggers `.github/workflows/deploy-site.yml`, which runs `npm --prefix web test`, packages the release archive, uploads it to the VPS over SSH (`VPS_HOST`, `VPS_HOST_KEY`, `VPS_SSH_KEY`), installs it atomically via `web/deploy/install.sh`, and verifies live endpoints (`/` 200, OG image 200, audio Range 206, `/stats` 401).

## Manual build and package

```sh
npm --prefix web test
node web/scripts/package-vps.mjs /tmp/noon-site.tar.gz
```

The archive contains `site/`, `web/scripts/*`, `web/stats/*`, and `web/deploy/*`. Credentials and `.env` files are never included.

## Install on VPS

```sh
scp /tmp/noon-site.tar.gz root@152.228.96.148:/tmp/noon-site.tar.gz
ssh root@152.228.96.148 '
  rm -rf /tmp/noon-site-install && mkdir -p /tmp/noon-site-install
  tar -xzf /tmp/noon-site.tar.gz -C /tmp/noon-site-install
  sh /tmp/noon-site-install/web/deploy/install.sh
  rm -rf /tmp/noon-site-install /tmp/noon-site.tar.gz
'
```

## Configure Caddy and DNS

Append `web/deploy/Caddyfile` to `/etc/caddy/Caddyfile`, validate and reload:

```sh
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
```

Point DNS records for `noonsound.com` and `www.noonsound.com` (A records, removing the old GitHub Pages IPs `185.199.108-111.153`) to `152.228.96.148`. Caddy provisions RSA 2048 TLS certificates automatically once DNS resolves to the VPS.

## Configure `/stats` (HTTP Basic Auth + GA4)

`/stats` returns `503` until `STATS_PASSWORD` is configured.

1. In Google Analytics (`analytics.google.com`) -> Admin -> Property access management for Noon (`G-1N9NNK8BWC`), add the service account email with **Viewer** role.
2. Copy the numeric **Property ID** from Admin -> Property details (not `G-1N9NNK8BWC`).
3. Place the service account JSON key at `/etc/noon-ga.json` and create `/etc/noon-site.env`:

```sh
cat <<'EOF' | tee /etc/noon-site.env >/dev/null
STATS_USER=noon
STATS_PASSWORD=<strong-password>
GA_PROPERTY=<numeric-property-id>
GA_KEY_FILE=/etc/noon-ga.json
EOF
chown root:noon-site /etc/noon-site.env /etc/noon-ga.json
chmod 640 /etc/noon-site.env /etc/noon-ga.json
systemctl restart noon-site.service
```
