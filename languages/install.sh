#!/bin/sh
# runs once when Languages is installed: Armenian is read out by edge-tts, in a venv of its own inside the dashboard CT
# (/opt/lang-tts, readable by the app user, idempotent; Languages works without it, only the Armenian speaker buttons need it)
CT=$(jq -r '.cts.dash.id // empty' /etc/dash/config.json)
[ -n "$CT" ] && [ "$(pct status "$CT" 2>/dev/null | awk '{print $2}')" = running ] || exit 0
pct exec "$CT" -- sh -c '[ -x /opt/lang-tts/bin/edge-tts ] || { python3 -m venv /opt/lang-tts && /opt/lang-tts/bin/pip install -q edge-tts; }; chmod -R go+rX /opt/lang-tts'
