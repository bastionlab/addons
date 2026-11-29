"""Pure helpers of the study add-on (no network, no agent): page markers, chunking, BM25, path guard, slugs."""
import math, re, time
from pathlib import Path


def pages_text(raw):
    """pdftotext output (pages split by form feeds) -> text with '--- page N ---' markers"""
    pages = raw.split("\f")
    if pages and not pages[-1].strip():
        pages.pop()
    return "\n".join(f"--- page {i} ---\n{p.strip(chr(10))}\n" for i, p in enumerate(pages, 1))


def chunks(text, size=1500):
    """-> [(n, text)]: one chunk per '--- page N ---' page (long pages split further, same n); a text without markers is
    cut into ~size pieces numbered 1.."""
    parts = re.split(r"^--- page (\d+) ---\n", text, flags=re.M)
    out = []
    if len(parts) > 1:
        for i in range(1, len(parts), 2):
            body = parts[i + 1].strip()
            for j in range(0, max(len(body), 1), size * 2):
                if body[j:j + size * 2].strip():
                    out.append((int(parts[i]), body[j:j + size * 2]))
        return out
    cur, n = "", 1
    for para in re.split(r"\n\s*\n", text):
        if cur and len(cur) + len(para) > size:
            out.append((n, cur.strip()))
            cur, n = "", n + 1
        cur += para + "\n\n"
    if cur.strip():
        out.append((n, cur.strip()))
    return out


def tokens(s):
    return [t for t in re.findall(r"\w+", s.lower()) if len(t) > 1]


def bm25(query, docs, k1=1.4, b=0.75):
    """scores for docs (list of str) against query, same order"""
    q = set(tokens(query))
    toks = [tokens(d) for d in docs]
    if not q or not toks:
        return [0.0] * len(docs)
    avg = sum(len(t) for t in toks) / len(toks) or 1
    df = {w: sum(1 for t in toks if w in set(t)) for w in q}
    n = len(toks)
    scores = []
    for t in toks:
        tf = {}
        for w in t:
            if w in q:
                tf[w] = tf.get(w, 0) + 1
        s = 0.0
        for w, f in tf.items():
            idf = math.log(1 + (n - df[w] + 0.5) / (df[w] + 0.5))
            s += idf * f * (k1 + 1) / (f + k1 * (1 - b + b * len(t) / avg))
        scores.append(s)
    return scores


def safe_join(root, rel):
    """root/rel if it stays inside root (symlinks and .. resolved), else None"""
    try:
        root = Path(root).resolve()
        p = (root / rel).resolve()
        p.relative_to(root)
        return p if p != root else None
    except (ValueError, OSError):
        return None


def redact(e):
    """an exception's text without any Moodle token (requests puts the full URL, ?token=..., in its messages)"""
    return re.sub(r"(token|wstoken)=[^&\s'\"]+", r"\1=***", str(e))


def slug(s, n=60):
    return re.sub(r"[^\w.-]+", "-", s or "", flags=re.U).strip("-.")[:n] or "x"


def strip_html(h):
    h = re.sub(r"(?is)<(script|style).*?</\1>", "", h or "")
    h = re.sub(r"(?i)<br\s*/?>|</p>|</li>|</div>", "\n", h)
    h = re.sub(r"<[^>]+>", "", h)
    import html
    return re.sub(r"\n{3,}", "\n\n", html.unescape(h)).strip()


# ---- semesters: ISIS course names carry the term in many spellings ("[WiSe 2026/27]", "SS24", "- WiSe 22/23") ----
_TAG = re.compile(r"(?<![A-Za-z])(?:(WiSe|WS|Wintersemester)|(SoSe|SS|Sommersemester))\s*(\d{4}|\d{2})(?:\s*/\s*(\d{4}|\d{2}))?(?!\d)", re.I)


def _year(v):
    n = int(v)
    return 2000 + n if n < 100 else n


def parse_semester(*names):
    """(key, label, name-without-the-tag) of the first name carrying a term, else (None, None, first name).
    key: "WS2026" = winter term starting Oct 2026, "SS2024" = summer term 2024."""
    for name in names:
        m = _TAG.search(name or "")
        if not m:
            continue
        y = _year(m.group(3))
        if m.group(1):
            key, label = f"WS{y}", f"WiSe {y}/{str(y + 1)[2:]}"
        else:
            key, label = f"SS{y}", f"SoSe {y}"
        return key, label, tidy_name((name[:m.start()] + " " + name[m.end():]))
    return None, None, tidy_name(names[0] if names else "")


def tidy_name(s):
    """drop brackets left empty by removing the term tag and the dashes/colons dangling at the ends"""
    s = s or ""
    for _ in range(3):
        s = re.sub(r"[\[(]\s*[-–—:,/|]*\s*[\])]", " ", s)
    s = re.sub(r"\s+", " ", s).strip(" \t-–—:,/|")
    return s


def semester_label(key):
    m = re.fullmatch(r"(WS|SS)(\d{4})", key or "")
    if not m:
        return key or ""
    y = int(m.group(2))
    return f"WiSe {y}/{str(y + 1)[2:]}" if m.group(1) == "WS" else f"SoSe {y}"


def semester_order(key):
    """sort value: newer terms are bigger (WS2026 starts after SS2026)"""
    m = re.fullmatch(r"(WS|SS)(\d{4})", key or "")
    return int(m.group(2)) * 2 + (m.group(1) == "WS") if m else 0


def current_semester(now=None):
    t = time.localtime(now if now is not None else time.time())
    if 4 <= t.tm_mon <= 9:
        return f"SS{t.tm_year}"
    return f"WS{t.tm_year if t.tm_mon >= 10 else t.tm_year - 1}"


# ---- Moodle HTML and assignment helpers ----

def html_text(h, limit=0):
    """Moodle HTML (summaries, intros, page bodies) -> readable plain text: block tags become line breaks, list items
    '- ', table cells ' | ', entities and non-breaking spaces resolved, blank runs collapsed. limit > 0 clips at a word."""
    import html
    h = re.sub(r"(?is)<(script|style|head)\b.*?</\1>", "", h or "")
    h = re.sub(r"(?is)<!--.*?-->", "", h)
    h = re.sub(r"(?i)<li\b[^>]*>", "\n- ", h)
    h = re.sub(r"(?i)</t[dh]>\s*(?=<t[dh]\b)", " | ", h)
    h = re.sub(r"(?i)<br\s*/?>|</(p|div|tr|h[1-6]|ul|ol|table|pre|blockquote)>|<(p|div|tr|h[1-6]|ul|ol|table|pre)\b[^>]*>", "\n", h)
    h = re.sub(r"<[^>]+>", "", h)
    h = html.unescape(h).replace("\xa0", " ").replace("​", "")
    h = re.sub(r"[ \t\r\f\v]+", " ", h)
    h = re.sub(r" ?\n ?", "\n", h)
    h = re.sub(r"\n+(?=- )", "\n", h)
    h = re.sub(r"\n{3,}", "\n\n", h).strip()
    return clip(h, limit) if limit else h


def clip(s, n):
    """s cut to at most n characters at a word boundary, with an ellipsis when something was dropped"""
    s = s or ""
    if len(s) <= n:
        return s
    cut = s[:n]
    sp = cut.rfind(" ")
    if sp > n * 0.6:
        cut = cut[:sp]
    return cut.rstrip() + "..."


def assign_status(sub_status, grading_status=None, grade=None):
    """Moodle submission state -> one of new / draft / submitted / graded"""
    if grade is not None or (grading_status or "").lower() == "graded":
        return "graded"
    s = (sub_status or "").lower()
    if s == "submitted":
        return "submitted"
    if s in ("draft", "reopened"):
        return "draft"
    return "new"


def parse_num(v):
    """'85.00000' / '85,5' / 85 -> float; None for empty, '-' and Moodle's -1 'not graded'"""
    if v is None or isinstance(v, bool):
        return None
    try:
        n = float(str(v).replace(",", ".").strip().rstrip("%").strip())
    except ValueError:
        return None
    return None if n < 0 else n
