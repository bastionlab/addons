"""Alert watch on the host: read-only helpers for the app (CT 104). GET /alertwatch/state returns what agent/alerts.py
keeps in /var/lib/dash/alerts.json (checked + log); GET /alertwatch/turns?ids=a-1,b-2 reads how the investigations'
Claude turns ended (/var/lib/dash-claude/<id>.jsonl, stream-json from claude -p)."""
import json
import re
import subprocess
import time
from datetime import datetime, timedelta
from pathlib import Path

from dash_sdk import cached, get

ALERTS = Path("/var/lib/dash/alerts.json")
TURNS = Path("/var/lib/dash-claude")
ID = re.compile(r"^[a-z0-9]+-\d+$")


JOBS = Path("/etc/pve/jobs.cfg")
HHMM = re.compile(r"^\s*schedule\s+(?:\*\s+)?(\d{1,2}):(\d{2})\s*$")


def _backup_times():
    """daily vzdump start times ("schedule 23:00") from /etc/pve/jobs.cfg; other calendar forms are not understood (= [])"""
    out, in_vzdump, enabled = [], False, True
    try:
        lines = JOBS.read_text().splitlines()
    except OSError:
        return []
    for line in lines:
        if line and not line[0].isspace():
            in_vzdump, enabled = line.startswith("vzdump:"), True
        elif in_vzdump:
            if line.strip() == "enabled 0":
                enabled = False
            m = HHMM.match(line)
            if m and enabled:
                out.append((int(m.group(1)), int(m.group(2))))
    return out


def _gaps():
    """when the host was off in the last 3 days: [(down, up)] in epoch s, from the journal's boot list"""
    try:
        boots = json.loads(subprocess.run(["journalctl", "--list-boots", "-o", "json", "--no-pager"], capture_output=True,
                                          text=True, timeout=10).stdout or "[]")
    except (OSError, ValueError, subprocess.SubprocessError):
        return []
    boots = sorted((b for b in boots if b.get("first_entry") and b.get("last_entry")), key=lambda b: b["first_entry"])
    since = time.time() - 3 * 86400
    return [(a["last_entry"] / 1e6, b["first_entry"] / 1e6) for a, b in zip(boots, boots[1:]) if b["first_entry"] / 1e6 > since]


@cached(300)
def missed_offline():
    """the latest scheduled backup the host slept through (it was powered off at that time), as epoch s, or None. A
    "backup stale" alert after such a night is expected, not a fault: the alert watch does not send Claude after it."""
    return _missed(_backup_times(), _gaps())


def _missed(times, gaps):
    hit = None
    for down, up in gaps:
        day = datetime.fromtimestamp(down).replace(hour=0, minute=0, second=0, microsecond=0)
        while day.timestamp() < up:
            for h, m in times:
                t = day.replace(hour=h, minute=m).timestamp()
                if down < t < up:
                    hit = max(hit or 0, t)
            day += timedelta(days=1)
    return hit


@get("/alertwatch/state", quiet=True)
def state(q):
    offline = missed_offline()
    try:
        d = json.loads(ALERTS.read_text())
    except (OSError, ValueError):
        return {"checked": None, "log": [], "backup_missed_offline": offline}
    log = d.get("log")
    return {"checked": d.get("checked"), "log": log if isinstance(log, list) else [], "backup_missed_offline": offline}


def _turn(tid):
    f = TURNS / f"{tid}.jsonl"
    text = None
    try:
        with f.open(errors="replace") as fh:
            for line in fh:  # big files: one line at a time
                if '"result"' not in line:
                    continue
                try:
                    o = json.loads(line)
                except ValueError:
                    continue
                if o.get("type") == "result":
                    text = str(o.get("result") or "")
    except OSError:
        return {"done": False, "cause": None, "allok": False}
    if text is None:
        return {"done": False, "cause": None, "allok": False}
    lines = [x.strip() for x in text.splitlines()]
    first = next((x for x in lines if x), "")
    # ALL-OK anywhere in the first line ("**ALL-OK** ...", "CAUSE: ... ALL-OK ..."), not only as its first word
    allok = "ALL-OK" in first
    if allok:
        cause = re.sub(r"^[\s*_`:-]+", "", first.split("ALL-OK", 1)[1]).strip() or first.replace("ALL-OK", "").strip(" *_`:-")
    else:
        cause = next((x[len("CAUSE:"):].strip() for x in lines if x.startswith("CAUSE:")), None)
        if cause is None:
            cause = next((x for x in lines if x), "")
    return {"done": True, "cause": cause[:200], "allok": allok}


@get("/alertwatch/turns", quiet=True)
def turns(q):
    raw = q.get("ids") or ""
    raw = raw[0] if isinstance(raw, list) else raw
    ids = [i for i in (x.strip() for x in raw.split(",")) if ID.match(i)][:40]
    return {i: _turn(i) for i in ids}
