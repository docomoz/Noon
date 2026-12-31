#!/bin/sh
set -eu

# Run from an extracted package on the VPS as root.
if [ "$(id -u)" -ne 0 ]; then echo 'Run as root' >&2; exit 1; fi
command -v systemctl >/dev/null
command -v /usr/bin/node >/dev/null || { echo 'Install Node.js 22 or newer at /usr/bin/node' >&2; exit 1; }
/usr/bin/node -e 'if (+process.versions.node.split(".")[0] < 22) process.exit(1)' || { echo 'Node.js 22 or newer is required' >&2; exit 1; }

cd "$(dirname "$0")/../.."
for file in \
  site/index.html \
  web/package.json \
  web/scripts/serve.mjs \
  web/scripts/ga.mjs \
  web/scripts/stats-server.mjs \
  web/stats/index.html \
  web/stats/world-110m.json \
  web/deploy/noon-site.service; do
  [ -f "$file" ] || { echo "Missing $file" >&2; exit 1; }
done

unit=/etc/systemd/system/noon-site.service
if [ -e "$unit" ] && ! grep -q '^# Managed by Noon site deploy$' "$unit"; then
  echo "Refusing to overwrite $unit" >&2; exit 1
fi

base=/opt/noon-site
if [ -e "$base/current" ] && [ ! -L "$base/current" ]; then
  echo "Refusing to overwrite $base/current" >&2; exit 1
fi

id noon-site >/dev/null 2>&1 || useradd --system --user-group --home-dir /nonexistent --shell /usr/sbin/nologin noon-site
install -d -m 755 "$base/releases"
release=$(mktemp -d "$base/releases/release.XXXXXXXX")
chmod 755 "$release"

cp -a site "$release/site"
install -d -m 755 "$release/web/scripts" "$release/web/stats"
install -m 644 web/package.json "$release/web/package.json"
install -m 644 web/scripts/serve.mjs "$release/web/scripts/serve.mjs"
install -m 644 web/scripts/ga.mjs "$release/web/scripts/ga.mjs"
install -m 644 web/scripts/stats-server.mjs "$release/web/scripts/stats-server.mjs"
install -m 644 web/stats/index.html "$release/web/stats/index.html"
install -m 644 web/stats/world-110m.json "$release/web/stats/world-110m.json"
chmod -R a+rX "$release"

install -m 644 web/deploy/noon-site.service "$unit"
if [ -f /etc/noon-site.env ]; then
  chown root:noon-site /etc/noon-site.env
  chmod 640 /etc/noon-site.env
fi
if [ -f /etc/noon-ga.json ]; then
  chown root:noon-site /etc/noon-ga.json
  chmod 640 /etc/noon-ga.json
fi

ln -s "$release" "$base/current.new"
mv -Tf "$base/current.new" "$base/current"
systemctl daemon-reload
systemctl enable noon-site.service
systemctl restart noon-site.service
systemctl is-active --quiet noon-site.service

# Keep the 3 most recent releases to save disk space.
ls -1dt "$base"/releases/release.* 2>/dev/null | tail -n +4 | xargs -r rm -rf

# Disable HTTP/3 (QUIC) and emit Alt-Svc: clear in Caddy so iOS Safari never stalls on UDP 443.
caddyfile=/etc/caddy/Caddyfile
if [ -f "$caddyfile" ] && [ -f web/deploy/configure-caddy.mjs ] && command -v caddy >/dev/null 2>&1; then
  tmp_caddy=$(mktemp /etc/caddy/.Caddyfile.noon.XXXXXX)
  status=$(/usr/bin/node web/deploy/configure-caddy.mjs "$caddyfile" "$tmp_caddy")
  if [ "$status" = "changed" ]; then
    if ! caddy validate --config "$tmp_caddy" --adapter caddyfile; then
      rm -f "$tmp_caddy"
      echo 'Caddyfile validation failed; leaving existing Caddyfile untouched.' >&2
      exit 1
    fi
    cp -a "$caddyfile" "${caddyfile}.bak.noon"
    cp "$tmp_caddy" "$caddyfile"
    rm -f "$tmp_caddy"
    if ! systemctl reload caddy; then
      cp -a "${caddyfile}.bak.noon" "$caddyfile"
      systemctl reload caddy || true
      echo 'Failed to reload Caddy; restored backup.' >&2
      exit 1
    fi
    systemctl is-active --quiet caddy
    echo 'Updated Caddyfile (HTTP/3 disabled, Alt-Svc: clear) and reloaded Caddy.'
  else
    rm -f "$tmp_caddy"
  fi
fi

echo 'Noon site is running on 127.0.0.1:4175.'
