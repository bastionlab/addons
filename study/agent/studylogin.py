"""TU Berlin ISIS (Moodle) login through Shibboleth, ending in a Moodle mobile web-service token.
Same flow as the Moodle app: launch.php -> SAML IdP form -> redirect to moodlemobile://token=<base64>."""
import base64, hashlib, json, random, re, time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

import requests

SITE = "https://isis.tu-berlin.de"
DIR = Path("/var/lib/dash-study")
TOKEN_FILE = DIR / "token.json"
UA = {"User-Agent": "Mozilla/5.0 (Linux; Android 13) MoodleMobile"}


class LoginRefused(ValueError):
    pass


def decode_token(location, passport):
    """moodlemobile://token=<b64> -> (token, private). b64 = 'token:::private' or 'sig:::token:::private'"""
    raw = location.split("://token=", 1)[1]
    raw = raw.split("&")[0] + "=" * (-len(raw.split("&")[0]) % 4)
    parts = base64.b64decode(raw).decode("utf-8", "replace").split(":::")
    if len(parts) == 3:
        sig, token, private = parts
        if sig != hashlib.md5((SITE + str(passport)).encode()).hexdigest():
            print("study: token signature does not match (continuing)", flush=True)
    elif len(parts) == 2:
        token, private = parts
    else:
        raise ValueError("unexpected token format from ISIS")
    return token, private


class _Form(HTMLParser):
    def __init__(self):
        super().__init__()
        self.forms, self.cur, self.err = [], None, False
        self.errors = []

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == "form":
            self.cur = {"action": a.get("action") or "", "inputs": {}}
            self.forms.append(self.cur)
        elif tag == "input" and self.cur is not None and a.get("name"):
            self.cur["inputs"][a["name"]] = a.get("value") or ""
        elif tag in ("span", "p", "div") and "login-error" in (a.get("class") or "") or a.get("class") == "form-element form-error":
            self.err = True

    def handle_endtag(self, tag):
        if tag == "form":
            self.cur = None
        self.err = False if tag in ("span", "p", "div") else self.err

    def handle_data(self, d):
        if self.err and d.strip():
            self.errors.append(d.strip())


def parse_forms(html):
    p = _Form()
    p.feed(html)
    return p.forms, p.errors


def tu_https(url):
    """only https URLs on *.tu-berlin.de may receive the password or the SAML response"""
    u = urlparse(url)
    h = (u.hostname or "").lower()
    if u.scheme != "https" or not (h == "tu-berlin.de" or h.endswith(".tu-berlin.de")):
        raise ValueError(f"refusing to send the TU login to {u.scheme}://{h or '?'} (not a TU Berlin https address)")
    return url


def _origin(url):
    u = urlparse(url)
    return f"{u.scheme}://{u.netloc}"


def login(user, password):
    """-> {"token", "private"}; raises LoginRefused for bad credentials, ValueError for a changed flow"""
    s = requests.Session()
    s.headers.update(UA)
    passport = str(random.random() * 1000)
    t = 30
    s.get(f"{SITE}/admin/tool/mobile/launch.php", params={"service": "moodle_mobile_app", "passport": passport,
          "urlscheme": "moodlemobile"}, timeout=t)
    r = s.get(f"{SITE}/auth/shibboleth/index.php", timeout=t)
    idp = _origin(r.url)
    forms, _ = parse_forms(r.text)
    # consent-less local-storage step: only present when the IdP asks the browser for its session storage
    if forms and "_eventId_proceed" in forms[0]["inputs"] and "j_username" not in forms[0]["inputs"]:
        f = forms[0]
        data = {**f["inputs"], "shib_idp_ls_exception.shib_idp_session_ss": "", "shib_idp_ls_success.shib_idp_session_ss": "true",
                "shib_idp_ls_supported": "true", "_eventId_proceed": ""}
        r = s.post(urljoin(r.url, f["action"]) if f["action"] else r.url, data=data, timeout=t)
    forms, _ = parse_forms(r.text)
    lf = next((f for f in forms if "j_username" in f["inputs"]), None)
    if not lf:
        raise ValueError(f"TU login page has no username field (ended at {r.url})")
    data = {**lf["inputs"], "j_username": user, "j_password": password, "_eventId_proceed": ""}
    r = s.post(tu_https(urljoin(r.url, lf["action"])), data=data, timeout=t)
    forms, errs = parse_forms(r.text)
    if errs or any("j_password" in f["inputs"] for f in forms):
        raise LoginRefused("TU login refused the username or password")
    sf = next((f for f in forms if "SAMLResponse" in f["inputs"]), None)
    if not sf:
        raise ValueError(f"TU login gave no SAML response (ended at {r.url})")
    r = s.post(tu_https(urljoin(r.url, sf["action"])), data=sf["inputs"], allow_redirects=False, timeout=t)
    for _ in range(15):
        loc = r.headers.get("Location", "")
        if "://token=" in loc:
            token, private = decode_token(loc, passport)
            return {"token": token, "private": private, "at": time.time()}
        if not (300 <= r.status_code < 400 and loc):
            break
        r = s.get(urljoin(r.url, loc), allow_redirects=False, timeout=t)
    raise ValueError(f"ISIS gave no token (ended at {r.url}, {r.status_code})")


def load_token():
    try:
        return json.loads(TOKEN_FILE.read_text())
    except (OSError, ValueError):
        return None


def save_token(t):
    DIR.mkdir(mode=0o700, parents=True, exist_ok=True)
    TOKEN_FILE.write_text(json.dumps(t))
    TOKEN_FILE.chmod(0o600)
