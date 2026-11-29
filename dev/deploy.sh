#!/usr/bin/env bash
# run by the core's deploy.sh: refresh the pv helper in every running dev box (CTs tagged "dev")
set -euo pipefail
PV="$(jq -r '.paths.devbox // "/root/devbox"' /etc/dash/config.json)/pv"
[ -x "$PV" ] || { echo "   no $PV, skipping"; exit 0; }
for id in $(pvesh get /cluster/resources --type vm --output-format json | jq -r '.[] | select(.status=="running" and ((.tags // "") | split(";") | index("dev"))) | .vmid'); do
  pct push "$id" "$PV" /usr/local/bin/pv --perms 755 && echo "   pv → CT $id"
done

# share links: dash-share in the dashboard CT, its public side behind Tailscale Funnel on :8443 (the dashboard on :443 stays tailnet-only)
DASH="$(jq -r '.cts.dash.id // 104' /etc/dash/config.json)"
HERE="$(cd "$(dirname "$0")" && pwd)"
pct exec "$DASH" -- sh -c 'getent group dash-share >/dev/null || groupadd --system dash-share
  id dash-share >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin -g dash-share dash-share
  mkdir -p /opt/dash-share /var/lib/dash-share /etc/dash-share && chown -R dash-share:dash-share /var/lib/dash-share && chmod 700 /var/lib/dash-share
  chgrp dash-share /etc/dash-share && chmod 750 /etc/dash-share; [ ! -e /etc/dash-share/agent.env ] || chgrp dash-share /etc/dash-share/agent.env'
# app links (Puzzles for people outside the tailnet): a key shared by dash-share and the app, kept once; systemd hands it to the app as DASH_SHARE_APP_KEY
pct exec "$DASH" -- sh -c '[ -s /etc/dash-share/app.env ] || { umask 027; printf "DASH_SHARE_APP_KEY=%s\n" "$(head -c32 /dev/urandom | base64 | tr "+/" "-_" | tr -d "=\n")" > /etc/dash-share/app.env; }
  chown root:dash-share /etc/dash-share/app.env; chmod 640 /etc/dash-share/app.env
  for u in dash dash-b; do mkdir -p /etc/systemd/system/$u.service.d
    [ -e /etc/systemd/system/$u.service.d/50-share.conf ] || printf "[Service]\n# share-link key (written next to dash-share; the app only reads it, see utils/auth.ts fromShare)\nEnvironmentFile=-/etc/dash-share/app.env\n" > /etc/systemd/system/$u.service.d/50-share.conf
  done; systemctl daemon-reload'
pct push "$DASH" "$HERE/share/share.mjs" /opt/dash-share/share.mjs
pct push "$DASH" "$HERE/share/dash-share.service" /etc/systemd/system/dash-share.service
pct exec "$DASH" -- sh -c 'systemctl daemon-reload && systemctl enable -q dash-share && systemctl restart dash-share' && echo "   dash-share → CT $DASH"
pct exec "$DASH" -- tailscale funnel status --json 2>/dev/null | jq -e '.AllowFunnel // {} | keys | any(endswith(":8443"))' >/dev/null \
  || echo "   share links stay closed until you run once: pct exec $DASH -- tailscale funnel --bg --https=8443 http://127.0.0.1:3100"
