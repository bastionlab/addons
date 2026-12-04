"""Study add-on: TU Berlin ISIS courses synced to /var/lib/dash-study (sqlite + files + text), deadlines, and the
per-course teacher context for chats (dash_sdk.chat_context). Login/token handling is in studylogin.py."""
import hashlib, json, mimetypes, os, re, shutil, sqlite3, subprocess, threading, time
from pathlib import Path
from urllib.parse import quote

import requests

from dash_sdk import chat_context, get, on_start, post, setting, secret, stream
import studylogin
from studytext import (assign_status, bm25, chunks, clip, current_semester, html_text, pages_text, parse_num, parse_semester,
                       redact, safe_join, semester_label, semester_order, slug, strip_html)

DIR = studylogin.DIR
DB = DIR / "study.db"
COURSES = DIR / "courses"
SITE = studylogin.SITE
TEXT_EXT = {".txt", ".md", ".py", ".java", ".c", ".tex", ".csv"}
LOCK = threading.Lock()  # one sync at a time
STATE = {"syncing": False}
FAILED = {}  # ws function -> redacted reason, for the optional parts a site does not offer (cleared when it works again)
BLOCK = DIR / "blocked"  # fingerprint of the credentials TU refused: no automatic retry until they change
DB_LOCK = threading.Lock()


class WsError(Exception):
    def __init__(self, code, msg):
        super().__init__(msg)
        self.code = code


def _db():
    DIR.mkdir(mode=0o700, parents=True, exist_ok=True)
    c = sqlite3.connect(DB, timeout=30)
    c.row_factory = sqlite3.Row
    c.executescript("""
    create table if not exists courses(id integer primary key, name text, short text, url text, hidden int default 0,
        enddate int default 0, current int default 1, synced real);
    create table if not exists items(course int, id text, section text, spos int, pos int, name text, kind text, url text,
        path text, mtime int, size int, fileurl text, primary key(course, id));
    create table if not exists deadlines(id text primary key, course int, name text, due int, kind text, status text,
        url text, intro text);
    create table if not exists announcements(id text primary key, course int, subject text, at int, text text);
    create table if not exists sync_log(at real, ok int, msg text);
    create table if not exists sections(course int, spos int, summary text, primary key(course, spos));
    create table if not exists assigns(course int, id int, cmid int, name text, intro text, due int, cutoff int, opens int,
        grade_max real, status text, submitted_at int, files text, grading_status text, grade real, feedback text, graded_at int,
        url text, attach text, primary key(course, id));
    create table if not exists quizzes(course int, id int, cmid int, name text, opens int, closes int, attempts int, best real,
        grade_max real, url text, primary key(course, id));
    create table if not exists grades(course int, pos int, name text, grade text, range text, percent real, feedback text,
        total int, primary key(course, pos));
    create table if not exists pages(course int, id text, name text, url text, text text, path text, primary key(course, id));""")
    if "pinned" not in {r["name"] for r in c.execute("pragma table_info(courses)")}:
        c.execute("alter table courses add column pinned int default 0")
    if "description" not in {r["name"] for r in c.execute("pragma table_info(items)")}:
        c.execute("alter table items add column description text")
    return c


SEM_RE = re.compile(r"^(?:auto|all|(?:WS|SS)\d{4})$")


def _selected():
    """the semester the owner picked (add-on setting `semester`): -> (setting value, effective key or "all")"""
    v = str(setting("study", "semester", "auto") or "auto").strip()
    v = v.upper() if v.upper() not in ("AUTO", "ALL") else v.lower()
    if not SEM_RE.match(v):
        v = "auto"
    return v, (current_semester() if v == "auto" else v)


def _sem(c):
    return parse_semester(c["name"], c["short"])


def _active(c, sel, pinned):
    """a course is synced when it is in the chosen semester (or all), or pinned"""
    return bool(pinned) or sel == "all" or _sem(c)[0] == sel


def _creds(over=None):
    if over:
        return str(over.get("user") or "").strip(), str(over.get("pass") or "")
    return str(setting("study", "tu_user", "") or "").strip(), secret("study", "tu_pass") or ""


# ---- Moodle web service ----

def _flat(params, prefix=""):
    out = {}
    for k, v in params.items():
        k = f"{prefix}[{k}]" if prefix else str(k)
        if isinstance(v, dict):
            out.update(_flat(v, k))
        elif isinstance(v, (list, tuple)):
            out.update(_flat(dict(enumerate(v)), k))
        else:
            out[k] = v
    return out


def _ws_call(token, fn, **params):
    r = requests.post(f"{SITE}/webservice/rest/server.php", data={"wstoken": token, "wsfunction": fn,
                      "moodlewsrestformat": "json", **_flat(params)}, timeout=60)
    r.raise_for_status()
    j = r.json()
    if isinstance(j, dict) and j.get("exception"):
        raise WsError(j.get("errorcode", ""), j.get("message", "web service error"))
    return j


class Api:
    """a token that is cached on disk and renewed once when ISIS says it is invalid"""

    def __init__(self, creds=None, save=True):
        self.creds, self.save = creds or _creds(), save
        self.tok = studylogin.load_token() if save else None

    def login(self):
        u, p = self.creds
        if not u or not p:
            raise studylogin.LoginRefused("TU Berlin username or password not set")
        self.tok = studylogin.login(u, p)
        if self.save:
            studylogin.save_token(self.tok)

    def __call__(self, fn, **params):
        if not self.tok:
            self.login()
        try:
            return _ws_call(self.tok["token"], fn, **params)
        except WsError as e:
            if e.code not in ("invalidtoken", "invalidlogin", "accessexception") or fn == "core_webservice_get_site_info" and e.code == "accessexception":
                raise
            self.login()
            return _ws_call(self.tok["token"], fn, **params)

    def once(self, fn, **params):
        """one call with the cached token, no re-login (optional parts: a refusal must not mint a new token each time)"""
        if not self.tok:
            self.login()
        return _ws_call(self.tok["token"], fn, **params)

    @property
    def token(self):
        return self.tok["token"]


# ---- sync ----

def _text_of(src, dst):
    ext = src.suffix.lower()
    dst.parent.mkdir(parents=True, exist_ok=True)
    if ext == ".pdf":
        r = subprocess.run(["pdftotext", "-layout", str(src), "-"], capture_output=True, timeout=180)
        if r.returncode == 0 and r.stdout.strip():
            dst.write_text(pages_text(r.stdout.decode("utf-8", "replace")))
    elif ext in TEXT_EXT:
        shutil.copyfile(src, dst)


def _download(api, url, dest, max_bytes):
    u = url + ("&" if "?" in url else "?") + "token=" + api.token
    tmp = dest.with_name(dest.name + ".part")
    dest.parent.mkdir(parents=True, exist_ok=True)
    with requests.get(u, stream=True, timeout=120) as r:
        r.raise_for_status()
        n = 0
        with tmp.open("wb") as f:
            for chunk in r.iter_content(1 << 20):
                n += len(chunk)
                if n > max_bytes:
                    tmp.unlink(missing_ok=True)
                    return False
                f.write(chunk)
    tmp.replace(dest)
    return True


def _twin(rel):
    """where the text version of files/<rel> lives, relative to text/"""
    return rel + ".txt" if rel.lower().endswith(".pdf") else rel


def _unlink_item(base, rel):
    """a file that left the course (or moved): drop it and its text version"""
    for root, r in ((base / "files", rel), (base / "text", _twin(rel))):
        p = safe_join(root, r)
        if p and p.is_file():
            p.unlink(missing_ok=True)


def _course_state(db, cid):
    return {r["id"]: r for r in db.execute("select * from items where course=?", (cid,))}


def _put_item(db, row):
    db.execute("insert or replace into items(course,id,section,spos,pos,name,kind,url,path,mtime,size,fileurl,description) "
               "values(?,?,?,?,?,?,?,?,?,?,?,?,?)", row)


def _sync_course(api, db, c, max_mb):
    cid = int(c["id"])
    base = COURSES / str(cid)
    files = base / "files"
    old = _course_state(db, cid)
    contents = api("core_course_get_contents", courseid=cid)
    used, seen = set(), set()
    db.execute("delete from sections where course=?", (cid,))
    for spos, sec in enumerate(contents):
        sname = sec.get("name") or f"Section {spos}"
        db.execute("insert into sections values(?,?,?)", (cid, spos, html_text(sec.get("summary"), 3000)))
        sdir = f"{spos:02d}-{slug(sname)}"
        for pos, mod in enumerate(sec.get("modules") or []):
            if mod.get("uservisible") is False:
                continue
            cm = str(mod.get("id"))
            kind = mod.get("modname") or "other"
            fl = [f for f in mod.get("contents") or [] if f.get("type") == "file"] if kind != "page" else []
            if not fl:
                iid = cm
                seen.add(iid)
                url = mod.get("url") or next((f.get("fileurl") for f in mod.get("contents") or [] if f.get("type") == "url"), None)
                _put_item(db, (cid, iid, sname, spos, pos, mod.get("name") or "", kind, url, None, None, None, None,
                               html_text(mod.get("description"), 1500)))
                if old.get(iid) and old[iid]["path"]:  # was a downloaded file before (e.g. a page's index.html)
                    _unlink_item(base, old[iid]["path"])
                continue
            for i, f in enumerate(fl):
                iid = cm if len(fl) == 1 else f"{cm}-{i}"
                seen.add(iid)
                fname = slug(f.get("filename") or "file", 120)
                sub = "/".join(slug(x, 60) for x in (f.get("filepath") or "/").split("/") if x not in ("", ".", ".."))
                rel = f"{sdir}/{sub}/{fname}" if sub else f"{sdir}/{fname}"
                if rel in used:
                    rel = f"{sdir}/{cm}-{fname}"
                used.add(rel)
                twin = _twin(rel)
                if not safe_join(files, rel) or not safe_join(base / "text", twin):
                    print(f"study: {cid} unsafe path {rel!r}, skipped", flush=True)
                    continue
                mt, size = int(f.get("timemodified") or 0), int(f.get("filesize") or 0)
                name = (mod.get("name") or fname) if len(fl) == 1 else f"{mod.get('name')} / {f.get('filename')}"
                p = old.get(iid)
                dest = files / rel
                path = rel
                if p and p["path"] and p["path"] != rel:
                    _unlink_item(base, p["path"])
                if p and p["path"] == rel and p["mtime"] == mt and p["size"] == size and dest.exists():
                    pass
                elif size > max_mb * 1048576:
                    path = None
                else:
                    try:
                        path = rel if _download(api, f["fileurl"], dest, max_mb * 1048576) else None
                        if path:
                            _text_of(dest, base / "text" / twin)
                    except (requests.RequestException, OSError, subprocess.SubprocessError) as e:
                        print(f"study: {cid} {rel}: {redact(e)}", flush=True)
                        path = None
                _put_item(db, (cid, iid, sname, spos, pos, name, kind, mod.get("url"), path, mt, size, f.get("fileurl"),
                               html_text(mod.get("description"), 1500) if i == 0 else ""))
    for iid in set(old) - seen:
        if old[iid]["path"]:
            _unlink_item(base, old[iid]["path"])
        db.execute("delete from items where course=? and id=?", (cid, iid))


def _put_deadline(db, cid, name, due, kind, status, url, intro=""):
    did = hashlib.sha1(f"{cid}|{name}|{due}".encode()).hexdigest()[:16]
    have = db.execute("select intro from deadlines where id=?", (did,)).fetchone()
    db.execute("insert or replace into deadlines values(?,?,?,?,?,?,?,?)",
               (did, cid, name, due, kind, status, url, intro or (have["intro"] if have else "")))


def _sync_deadlines(api, db, ids):
    now = int(time.time())
    try:
        res = api("mod_assign_get_assignments", courseids=ids)
        for c in res.get("courses", []):
            for a in c.get("assignments", []):
                if a.get("duedate"):
                    _put_deadline(db, c["id"], a["name"], a["duedate"], "assign", None,
                                  f"{SITE}/mod/assign/view.php?id={a.get('cmid')}", strip_html(a.get("intro"))[:1500])
    except (WsError, requests.RequestException) as e:
        print(f"study: assignments: {redact(e)}", flush=True)
    try:
        res = api("core_calendar_get_action_events_by_timesort", timesortfrom=now - 86400, limitnum=50)
        for e in res.get("events", []):
            cid = (e.get("course") or {}).get("id")
            if cid in ids and e.get("timesort"):
                _put_deadline(db, cid, e.get("activityname") or e.get("name"), e["timesort"], e.get("modulename") or "event",
                              "open" if (e.get("action") or {}).get("actionable") else "done", e.get("url") or "")
    except (WsError, requests.RequestException) as e:
        print(f"study: calendar: {redact(e)}", flush=True)


def _sync_news(api, db, ids):
    try:
        for f in api("mod_forum_get_forums_by_courses", courseids=ids):
            if f.get("type") != "news":
                continue
            d = api("mod_forum_get_forum_discussions", forumid=f["id"], perpage=10)
            for x in d.get("discussions", []):
                db.execute("insert or replace into announcements values(?,?,?,?,?)",
                           (f"{f['id']}-{x['id']}", f["course"], x.get("subject") or x.get("name"),
                            x.get("timemodified") or x.get("created"), strip_html(x.get("message"))[:4000]))
    except (WsError, requests.RequestException, KeyError) as e:
        print(f"study: news: {redact(e)}", flush=True)


def _try(api, fn, **params):
    """an optional web service call: None (and one log line per function) when the site refuses or lacks it"""
    try:
        r = api.once(fn, **params)
        FAILED.pop(fn, None)
        return r
    except (WsError, requests.RequestException, ValueError, KeyError, TypeError) as e:
        if fn not in FAILED:
            print(f"study: {fn}: {redact(e)[:200]}", flush=True)
        FAILED[fn] = redact(e)[:200]
        return None


def _sync_assignments(api, db, ids, userid, max_mb):
    res = _try(api, "mod_assign_get_assignments", courseids=ids)
    if not isinstance(res, dict):
        return
    for c in res.get("courses", []):
        cid = int(c["id"])
        old = {r["id"]: r for r in db.execute("select id, attach from assigns where course=?", (cid,))}
        keep = set()
        for a in c.get("assignments", []):
            aid = int(a["id"])
            keep.add(aid)
            time.sleep(0.2)  # polite: one submission-status call per assignment
            st = _try(api, "mod_assign_get_submission_status", assignid=aid, userid=userid)
            st = st if isinstance(st, dict) else {}
            last = st.get("lastattempt") or {}
            sub = last.get("submission") or {}
            fb = st.get("feedback") or {}
            gr = fb.get("grade") or {}
            grade = parse_num(gr.get("grade"))
            names, comment = [], ""
            for pl in sub.get("plugins") or []:
                for fa in pl.get("fileareas") or []:
                    names += [f.get("filename") for f in fa.get("files") or [] if f.get("filename")]
            for pl in fb.get("plugins") or []:
                if pl.get("type") == "comments":
                    comment = html_text(" ".join(e.get("text") or "" for e in pl.get("editorfields") or []), 3000)
            gmax = parse_num(a.get("grade"))
            attach = []
            for f in a.get("introattachments") or []:
                fname = slug(f.get("filename") or "file", 120)
                rel = f"assignments/{a.get('cmid')}-{slug(a.get('name'), 40)}/{fname}"
                base = COURSES / str(cid)
                dest = safe_join(base / "files", rel)
                twin = _twin(rel)
                if not dest or not safe_join(base / "text", twin):
                    continue
                size = int(f.get("filesize") or 0)
                ok = dest.exists() and (not size or dest.stat().st_size == size)
                if not ok:
                    if size > max_mb * 1048576:
                        continue
                    try:
                        ok = _download(api, f["fileurl"], dest, max_mb * 1048576)
                        if ok:
                            _text_of(dest, base / "text" / twin)
                    except (requests.RequestException, OSError, subprocess.SubprocessError, KeyError) as e:
                        print(f"study: {cid} {rel}: {redact(e)}", flush=True)
                        ok = False
                if ok:
                    attach.append({"name": f.get("filename") or fname, "path": rel, "size": size or dest.stat().st_size})
            db.execute("insert or replace into assigns values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                       (cid, aid, a.get("cmid"), a.get("name") or "", html_text(a.get("intro"), 4000), a.get("duedate") or 0,
                        a.get("cutoffdate") or 0, a.get("allowsubmissionsfromdate") or 0, gmax if gmax else None,
                        assign_status(sub.get("status"), last.get("gradingstatus"), grade), sub.get("timemodified") or 0,
                        json.dumps(names), last.get("gradingstatus") or "", grade, comment, gr.get("timemodified") or 0,
                        f"{SITE}/mod/assign/view.php?id={a.get('cmid')}", json.dumps(attach)))
        for aid in set(old) - keep:
            db.execute("delete from assigns where course=? and id=?", (cid, aid))
        db.commit()
        for r in db.execute("select * from assigns where course=? and status in ('submitted','graded') and due>0", (cid,)).fetchall():
            db.execute("update deadlines set status='submitted' where course=? and name=? and due=?", (cid, r["name"], r["due"]))
    db.commit()


def _sync_quizzes(api, db, ids, userid):
    res = _try(api, "mod_quiz_get_quizzes_by_courses", courseids=ids)
    if not isinstance(res, dict):
        return
    by = {}
    for q in res.get("quizzes", []):
        by.setdefault(int(q["course"]), []).append(q)
    for cid in ids:
        db.execute("delete from quizzes where course=?", (cid,))
        for q in by.get(cid, []):
            best = _try(api, "mod_quiz_get_user_best_grade", quizid=q["id"], userid=userid)
            best = parse_num(best.get("grade")) if isinstance(best, dict) and best.get("hasgrade") else None
            gmax = parse_num(q.get("grade"))
            db.execute("insert or replace into quizzes values(?,?,?,?,?,?,?,?,?,?)",
                       (cid, q["id"], q.get("coursemodule"), q.get("name") or "", q.get("timeopen") or 0, q.get("timeclose") or 0,
                        q.get("attempts") or 0, best, gmax if gmax else None, f"{SITE}/mod/quiz/view.php?id={q.get('coursemodule')}"))
    db.commit()


def _sync_grades(api, db, ids, userid):
    for cid in ids:
        res = _try(api, "gradereport_user_get_grade_items", courseid=cid, userid=userid)
        if not isinstance(res, dict):
            continue
        rows = []
        for ug in res.get("usergrades", []):
            for g in ug.get("gradeitems", []):
                total = g.get("itemtype") == "course"
                shown = html_text(g.get("gradeformatted"))
                if shown in ("", "-") and not total:
                    continue
                if shown in ("", "-") and not html_text(g.get("feedback")):
                    continue
                pct = parse_num(g.get("percentageformatted"))
                gm = parse_num(g.get("graderaw"))
                mx = parse_num(g.get("grademax"))
                if pct is None and gm is not None and mx:
                    pct = gm / mx * 100
                rows.append((g.get("itemname") or "", shown, html_text(g.get("rangeformatted")), pct, html_text(g.get("feedback"), 1500), int(total)))
        db.execute("delete from grades where course=?", (cid,))
        for i, r in enumerate(rows):
            db.execute("insert into grades values(?,?,?,?,?,?,?,?)", (cid, i, *r))
    db.commit()


def _sync_pages(api, db, ids):
    res = _try(api, "mod_page_get_pages_by_courses", courseids=ids)
    if isinstance(res, dict):
        by = {}
        for pg in res.get("pages", []):
            by.setdefault(int(pg["course"]), []).append(pg)
        for cid in ids:
            base = COURSES / str(cid) / "text"
            old = {r["id"]: r["path"] for r in db.execute("select id, path from pages where course=?", (cid,))}
            keep = set()
            for pg in by.get(cid, []):
                pid = str(pg.get("coursemodule"))
                keep.add(pid)
                text = html_text(pg.get("content"))
                rel = f"pages/{slug(pg.get('name'), 60)}-{pid}.txt"
                dest = safe_join(base, rel)
                if dest and text:
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    dest.write_text(f"{pg.get('name')}\n\n{text}\n")
                url = db.execute("select url from items where course=? and id=?", (cid, pid)).fetchone()
                db.execute("insert or replace into pages values(?,?,?,?,?,?)",
                           (cid, pid, pg.get("name") or "", (url["url"] if url else None) or f"{SITE}/mod/page/view.php?id={pid}",
                            text, rel if dest and text else None))
            for pid in set(old) - keep:
                if old[pid]:
                    p = safe_join(base, old[pid])
                    if p and p.is_file():
                        p.unlink(missing_ok=True)
                db.execute("delete from pages where course=? and id=?", (cid, pid))
    res = _try(api, "mod_url_get_urls_by_courses", courseids=ids)
    if isinstance(res, dict):
        for u in res.get("urls", []):
            if u.get("externalurl"):
                db.execute("update items set url=? where course=? and id=?", (u["externalurl"], u["course"], str(u.get("coursemodule"))))
    db.commit()


def _sync_extra(api, db, ids, userid, max_mb):
    """assignments + submission state, quizzes, grades, pages, link targets: every part best effort"""
    for fn, args in ((_sync_assignments, (api, db, ids, userid, max_mb)), (_sync_quizzes, (api, db, ids, userid)),
                     (_sync_grades, (api, db, ids, userid)), (_sync_pages, (api, db, ids))):
        try:
            fn(*args)
        except (sqlite3.Error, OSError) as e:
            print(f"study: {fn.__name__}: {redact(e)[:200]}", flush=True)


def _course_md(db, cid):
    c = db.execute("select * from courses where id=?", (cid,)).fetchone()
    out = [f"# {c['name']}", "", f"Course page: {c['url']}", ""]
    sums = {r["spos"]: r["summary"] for r in db.execute("select * from sections where course=?", (cid,))}
    pages = {r["id"]: r for r in db.execute("select * from pages where course=?", (cid,))}
    sec = None
    for it in db.execute("select * from items where course=? order by spos, pos, id", (cid,)):
        if it["section"] != sec:
            sec = it["section"]
            out += ["", f"## {sec}"]
            if sums.get(it["spos"]):
                out.append(clip(sums[it["spos"]], 600).replace("\n", " "))
        if it["path"]:
            t = it["path"] + ".txt" if it["path"].lower().endswith(".pdf") else it["path"]
            has = (COURSES / str(cid) / "text" / t).exists()
            out.append(f"- {it['name']} -> files/{it['path']}" + (f" (text: text/{t})" if has else ""))
        else:
            pg = pages.get(it["id"])
            out.append(f"- {it['name']} [{it['kind']}]" + (f" {it['url']}" if it["url"] else "") +
                       (f" (text: text/{pg['path']})" if pg and pg["path"] else ""))
        if it["description"]:
            out.append("  " + clip(it["description"], 300).replace("\n", " "))
    out += ["", "## Assignments"]
    now = time.time()
    for a in db.execute("select * from assigns where course=? order by (due=0), due", (cid,)):
        line = f"- {a['name']} [{a['status']}]" + (f", due {_fmt(a['due'])}" if a["due"] else "")
        if a["grade"] is not None:
            line += f", grade {a['grade']:g}" + (f"/{a['grade_max']:g}" if a["grade_max"] else "")
        out.append(line)
        if a["intro"]:
            out.append("  " + clip(a["intro"], 500).replace("\n", " "))
        if a["feedback"]:
            out.append("  Feedback: " + clip(a["feedback"], 400).replace("\n", " "))
        for f in json.loads(a["attach"] or "[]"):
            out.append(f"  attachment: files/{f['path']}")
        if a["due"] and a["due"] < now and a["status"] in ("new", "draft"):
            out.append("  (past due, not submitted)")
    if not db.execute("select 1 from assigns where course=?", (cid,)).fetchone():
        out.append("- none known")
    qz = db.execute("select * from quizzes where course=? order by closes", (cid,)).fetchall()
    if qz:
        out += ["", "## Quizzes"]
        for q in qz:
            out.append(f"- {q['name']}" + (f", opens {_fmt(q['opens'])}" if q["opens"] else "") +
                       (f", closes {_fmt(q['closes'])}" if q["closes"] else "") +
                       (f", best grade {q['best']:g}" + (f"/{q['grade_max']:g}" if q["grade_max"] else "") if q["best"] is not None else ""))
    gr = db.execute("select * from grades where course=? order by pos", (cid,)).fetchall()
    if gr:
        out += ["", "## Grades"]
        for g in gr:
            out.append(f"- {g['name'] or 'Course total'}: {g['grade']}" + (f" ({g['range']})" if g["range"] else "") +
                       (f" {g['percent']:.0f}%" if g["percent"] is not None else "") +
                       (f" - {clip(g['feedback'], 200)}" if g["feedback"] else ""))
    out += ["", "## Upcoming deadlines"]
    dl = db.execute("select * from deadlines where course=? and due>=? order by due", (cid, time.time() - 86400)).fetchall()
    for d in dl:
        out.append(f"- {_fmt(d['due'])}: {d['name']} ({d['kind']})")
        if d["intro"]:
            out.append("  " + d["intro"][:400].replace("\n", " "))
    if not dl:
        out.append("- none known")
    out += ["", "## Recent announcements"]
    for a in db.execute("select * from announcements where course=? order by at desc limit 8", (cid,)):
        out += [f"- {_fmt(a['at'])}: {a['subject']}", "  " + (a["text"] or "")[:500].replace("\n", " ")]
    p = COURSES / str(cid)
    p.mkdir(parents=True, exist_ok=True)
    (p / "COURSE.md").write_text("\n".join(out) + "\n")


def _fmt(t):
    return time.strftime("%Y-%m-%d %H:%M", time.localtime(t or 0))


def _fp():
    u, p = _creds()
    return hashlib.sha256(f"{u}\n{p}".encode()).hexdigest()


def _blocked():
    """TU refused exactly these credentials before: no automatic attempt until they change"""
    try:
        return BLOCK.read_text() == _fp()
    except OSError:
        return False


def sync_now(manual=False):
    if not LOCK.acquire(blocking=False):
        return False
    STATE["syncing"] = True
    msg, ok, db = "", 0, None
    if manual:
        BLOCK.unlink(missing_ok=True)
    try:
        db = _db()
        api = Api()
        try:
            info = api("core_webservice_get_site_info")
            now = int(time.time())
            courses = api("core_enrol_get_users_courses", userid=info["userid"])
            db.execute("update courses set current=0")
            keep = []
            for c in courses:
                end = c.get("enddate") or 0
                if end and end < now - 30 * 86400:
                    continue
                db.execute("insert into courses(id,name,short,url,enddate,current) values(?,?,?,?,?,1) on conflict(id) do update "
                           "set name=excluded.name, short=excluded.short, url=excluded.url, enddate=excluded.enddate, current=1",
                           (c["id"], c.get("fullname"), c.get("shortname"), f"{SITE}/course/view.php?id={c['id']}", end))
                keep.append(c)
            db.commit()
            mb = float(setting("study", "max_file_mb", 100) or 100)
            sel = _selected()[1]
            shown = []
            for c in keep:
                r = db.execute("select hidden, pinned from courses where id=?", (c["id"],)).fetchone()
                if not r["hidden"] and _active({"name": c.get("fullname"), "short": c.get("shortname")}, sel, r["pinned"]):
                    shown.append(c)
            for c in shown:
                try:
                    _sync_course(api, db, c, mb)
                    db.execute("update courses set synced=? where id=?", (time.time(), c["id"]))
                    db.commit()
                except (WsError, requests.RequestException) as e:
                    msg += f"{c.get('shortname')}: {redact(e)}; "
            ids = [c["id"] for c in shown]
            if ids:
                _sync_deadlines(api, db, ids)
                _sync_news(api, db, ids)
                _sync_extra(api, db, ids, info["userid"], mb)
            db.commit()
            for c in shown:
                _course_md(db, c["id"])
            ok = 1
        except studylogin.LoginRefused as e:
            msg = redact(e)
            if "refused" in msg:  # wrong username/password (not merely "not set")
                try:
                    DIR.mkdir(mode=0o700, parents=True, exist_ok=True)
                    BLOCK.write_text(_fp())
                except OSError:
                    pass
        except Exception as e:  # any other failure still counts as an attempt (the loop backs off on it)
            msg = redact(f"{type(e).__name__}: {e}")[:300]
    except Exception as e:
        msg = redact(f"{type(e).__name__}: {e}")[:300]
        print(f"study sync: {msg}", flush=True)
    finally:
        try:
            if db is None:
                db = _db()
            db.execute("insert into sync_log values(?,?,?)", (time.time(), ok, msg[:500]))
            db.execute("delete from sync_log where at < ?", (time.time() - 30 * 86400,))
            db.commit()
        except Exception as e:
            print(f"study sync log: {redact(e)}", flush=True)
        finally:
            if db is not None:
                db.close()
            STATE["syncing"] = False
            LOCK.release()
    return True


def next_wait(hours, fails):
    """seconds to wait after the last attempt: sync_hours normally; after failures 30 min doubling, capped at sync_hours
    (6 h when it is 0)"""
    if not fails:
        return hours * 3600
    cap = hours * 3600 if hours > 0 else 6 * 3600
    return min(max(1800, 1800 * 2 ** (fails - 1)), max(cap, 1800))


@on_start
def loop():
    def run():
        time.sleep(60)
        first = True
        while True:
            try:
                hours = float(setting("study", "sync_hours", 3) or 0)
                u, p = _creds()
                if hours > 0 and u and p and not _blocked():
                    db = _db()
                    try:
                        rows = db.execute("select at, ok from sync_log order by at desc limit 12").fetchall()
                    finally:
                        db.close()
                    last = rows[0]["at"] if rows else 0
                    fails = 0
                    for r in rows:
                        if r["ok"]:
                            break
                        fails += 1
                    wait = next_wait(hours, fails) if fails else min(hours * 3600, 900) if first else hours * 3600
                    if time.time() - last >= wait:
                        sync_now()
                first = False
            except Exception as e:
                print(f"study loop: {redact(e)}", flush=True)
            time.sleep(60)
    threading.Thread(target=run, daemon=True, name="study-sync").start()


# ---- routes ----

@get("/study/status", quiet=True)
def status(q):
    u, p = _creds()
    with _db() as db:
        last = db.execute("select * from sync_log order by at desc limit 1").fetchone()
        okl = db.execute("select max(at) t from sync_log where ok=1").fetchone()["t"]
        n = db.execute("select count(*) n from courses where current=1").fetchone()["n"]
    return {"configured": bool(u and p), "logged_in": bool(studylogin.load_token()) and not (last and not last["ok"] and "refused" in (last["msg"] or "")),
            "syncing": STATE["syncing"], "last_sync": okl, "last_error": redact(last["msg"] or "") or None if last and not last["ok"] else None,
            "courses": n, "ws_failed": sorted(FAILED)}


@post("/study/sync")
def sync(body):
    threading.Thread(target=sync_now, kwargs={"manual": True}, daemon=True, name="study-sync-now").start()
    return {"started": True}


@post("/study/test-login")
def test_login(body):
    over = {"user": body["user"], "pass": body.get("pass")} if body.get("user") else None
    try:
        api = Api(_creds(over), save=not over)
        if not over:
            BLOCK.unlink(missing_ok=True)
        api.login()
        info = api("core_webservice_get_site_info")
        return {"ok": True, "user": info.get("fullname")}
    except studylogin.LoginRefused as e:
        if not over and "refused" in str(e):
            BLOCK.write_text(_fp())
        return {"ok": False, "error": str(e)}
    except (WsError, requests.RequestException, ValueError, KeyError) as e:
        return {"ok": False, "error": redact(e)[:300]}


def _next_due(db, cid):
    r = db.execute("select name, due from deadlines where course=? and due>=? order by due limit 1", (cid, time.time())).fetchone()
    return {"name": r["name"], "due": r["due"]} if r else None


@get("/study/courses")
def courses(q):
    with _db() as db:
        out = []
        sel_set, sel = _selected()
        cur = current_semester()
        rows = list(db.execute("select * from courses where current=1 order by name"))
        sems = {cur: 0}
        if sel != "all":
            sems.setdefault(sel, 0)
        for c in rows:
            k = _sem(c)[0]
            if k:
                sems[k] = sems.get(k, 0) + 1
        for c in rows:
            key, label, disp = _sem(c)
            n = db.execute("select count(*) n from items where course=? and path is not null", (c["id"],)).fetchone()["n"]
            new = db.execute("select count(*) n from items where course=? and path is not null and mtime>?",
                             (c["id"], time.time() - 7 * 86400)).fetchone()["n"]
            out.append({"id": c["id"], "name": c["name"], "short": c["short"], "url": c["url"], "hidden": bool(c["hidden"]),
                        "pinned": bool(c["pinned"]), "active": _active(c, sel, c["pinned"]), "semester": key,
                        "semester_label": label, "display": disp, "short_display": parse_semester(c["short"] or c["name"])[2],
                        "synced": c["synced"], "files": n, "new": new, "next_due": _next_due(db, c["id"]),
                        "open_assignments": db.execute("select count(*) n from assigns where course=? and status in ('new','draft') "
                                                       "and (due=0 or due>=?)", (c["id"], time.time())).fetchone()["n"]})
    return {"courses": out, "current": cur, "selected": sel, "setting": sel_set,
            "semesters": [{"key": k, "label": semester_label(k), "count": v}
                          for k, v in sorted(sems.items(), key=lambda kv: -semester_order(kv[0]))]}


@post("/study/semester")
def semester(body):
    import settings
    v = str(body.get("semester") or "").strip()
    v = v.upper() if v.upper() not in ("AUTO", "ALL") else v.lower()
    if not SEM_RE.match(v):
        raise ValueError("semester: auto, all or e.g. WS2026")
    settings.set_value("study", "semester", v)
    return {"ok": True, "setting": v, "selected": _selected()[1]}


@post("/study/course/pin")
def pin(body):
    with _db() as db:
        db.execute("update courses set pinned=? where id=?", (1 if body.get("pinned") else 0, int(body["id"])))
    return {"ok": True}


@post("/study/course/hide")
def hide(body):
    with _db() as db:
        db.execute("update courses set hidden=? where id=?", (1 if body.get("hidden") else 0, int(body["id"])))
    return {"ok": True}


def _json(v, d):
    try:
        return json.loads(v or "")
    except ValueError:
        return d


@get("/study/course")
def course(q):
    cid = int(q["id"])
    with _db() as db:
        c = db.execute("select * from courses where id=?", (cid,)).fetchone()
        if not c:
            raise ValueError("unknown course")
        sums = {r["spos"]: r["summary"] for r in db.execute("select * from sections where course=?", (cid,))}
        secs, kinds, files = {}, {}, 0
        for it in db.execute("select * from items where course=? order by spos, pos, id", (cid,)):
            d = {"id": it["id"], "name": it["name"], "kind": it["kind"]}
            if it["path"]:
                d.update(path=it["path"], mtime=it["mtime"], size=it["size"])
                files += 1
            if it["url"]:
                d["url"] = it["url"]
            if it["description"]:
                d["description"] = it["description"]
            kinds[it["kind"]] = kinds.get(it["kind"], 0) + 1
            secs.setdefault((it["spos"], it["section"]), []).append(d)
        dl = [{"id": d["id"], "name": d["name"], "due": d["due"], "kind": d["kind"], "status": d["status"], "url": d["url"]}
              for d in db.execute("select * from deadlines where course=? order by due", (cid,))]
        an = [{"subject": a["subject"], "at": a["at"], "text": a["text"]}
              for a in db.execute("select * from announcements where course=? order by at desc limit 20", (cid,))]
        asg = [{"id": a["id"], "cmid": a["cmid"], "name": a["name"], "intro": a["intro"], "due": a["due"], "cutoff": a["cutoff"],
                "opens": a["opens"], "status": a["status"], "submitted_at": a["submitted_at"], "files": _json(a["files"], []),
                "grading_status": a["grading_status"], "grade": a["grade"], "grade_max": a["grade_max"], "feedback": a["feedback"],
                "graded_at": a["graded_at"], "url": a["url"], "attachments": _json(a["attach"], [])}
               for a in db.execute("select * from assigns where course=? order by (due=0), due", (cid,))]
        qz = [{"id": x["id"], "cmid": x["cmid"], "name": x["name"], "opens": x["opens"], "closes": x["closes"], "attempts": x["attempts"],
               "best": x["best"], "grade_max": x["grade_max"], "url": x["url"]}
              for x in db.execute("select * from quizzes where course=? order by (closes=0), closes", (cid,))]
        gr = [{"name": g["name"], "grade": g["grade"], "range": g["range"], "percent": g["percent"], "feedback": g["feedback"],
               "total": bool(g["total"])} for g in db.execute("select * from grades where course=? order by pos", (cid,))]
        pg = [{"id": x["id"], "name": x["name"], "text": clip(x["text"], 4000), "url": x["url"]}
              for x in db.execute("select * from pages where course=? order by name", (cid,))]
    return {"course": {"id": c["id"], "name": c["name"], "short": c["short"], "url": c["url"], "display": _sem(c)[2],
                       "semester_label": _sem(c)[1], "synced": c["synced"], "pinned": bool(c["pinned"]), "hidden": bool(c["hidden"])},
            "sections": [{"name": k[1], "summary": sums.get(k[0], ""), "items": v} for k, v in sorted(secs.items())],
            "deadlines": dl, "announcements": an, "assignments": asg, "quizzes": qz, "grades": gr, "pages": pg,
            "counts": {"items": sum(len(v) for v in secs.values()), "files": files, "assignments": len(asg), "quizzes": len(qz),
                       "grades": len(gr), "pages": len(pg), "announcements": len(an), "deadlines": len(dl), "kinds": kinds}}


@get("/study/deadlines")
def deadlines(q):
    with _db() as db:
        rows = db.execute("select d.*, c.name cname, c.short cshort, c.pinned cpinned from deadlines d join courses c on c.id=d.course "
                          "where c.current=1 and c.hidden=0 and d.due>=? order by d.due", (time.time(),)).fetchall()
        sel = _selected()[1]
        rows = [r for r in rows if _active({"name": r["cname"], "short": r["cshort"]}, sel, r["cpinned"])]
    return {"deadlines": [{"course_id": r["course"], "course": r["cname"], "name": r["name"], "due": r["due"],
                           "kind": r["kind"], "status": r["status"], "url": r["url"]} for r in rows]}


@stream("/study/file")
def file(h, q):
    cid = str(int(q["course"]))
    p = safe_join(COURSES / cid / "files", q.get("path") or "")
    if not p or not p.is_file():
        h.send_response(404)
        h.send_header("Content-Type", "application/json")
        h.end_headers()
        h.wfile.write(b'{"error": "not found"}')
        return
    ctype = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
    h.send_response(200)
    h.send_header("Content-Type", ctype)
    h.send_header("Content-Length", str(p.stat().st_size))
    h.send_header("Content-Disposition", "inline; filename*=UTF-8''" + quote(p.name))
    h.send_header("X-Content-Type-Options", "nosniff")
    h.end_headers()
    with p.open("rb") as f:
        while b := f.read(1 << 20):
            h.wfile.write(b)


# ---- chat context ----

TEACHER = """You are the owner's teacher for the TU Berlin course "{name}". The course materials are in {dir}: read COURSE.md first (it is the index), use the text/ versions of PDFs (page markers "--- page N ---"), originals are under files/.

How to teach:
- Small steps: one idea per message, short. End each step with a quick check question or "ready for the next step?" and wait for the answer. Never dump a whole topic in one message. If the owner asks to learn the whole course or a topic, first propose a short numbered lesson plan, then go step by step.
- Ground everything in the course materials and cite file and page, e.g. (Folien 04, p. 12). Say clearly when something is not covered by the course and you are using general knowledge.
- Homework and assignments: hints and guiding questions first, check the owner's attempts, give a full solution only when the owner explicitly asks for it.
- Match the language the owner writes in; keep course terms in the course's language.
- Progress: keep notes of the lesson plan and where the owner is in {dir}/progress.md if writing is allowed, and read it at the start of a chat to resume.
"""


TEACHER_NOFILES = """You are the owner's teacher for the TU Berlin course "{name}". You cannot open files: use only the course passages below (each is prefixed with [file p.N]) and cite them, e.g. (Folien 04, p. 12).

How to teach:
- Small steps: one idea per message, short. End each step with a quick check question or "ready for the next step?" and wait for the answer. Never dump a whole topic in one message. If the owner asks to learn the whole course or a topic, first propose a short numbered lesson plan, then go step by step.
- Say clearly when something is not covered by the passages and you are using general knowledge.
- Homework and assignments: hints and guiding questions first, check the owner's attempts, give a full solution only when the owner explicitly asks for it.
- Match the language the owner writes in; keep course terms in the course's language.
"""


def _passages(cid, q, allowed=None, limit=6000, top=6):
    root = COURSES / str(cid)
    if not q:
        try:
            return (root / "COURSE.md").read_text()[:1500]
        except OSError:
            return ""
    docs, labels = [], []
    for f in sorted((root / "text").rglob("*.txt")) if (root / "text").is_dir() else []:
        try:
            t = f.read_text(errors="replace")
        except OSError:
            continue
        rel = str(f.relative_to(root / "text"))
        if allowed is not None and rel not in allowed:  # left over from an item that is gone
            continue
        for n, ch in chunks(t):
            docs.append(ch)
            labels.append(f"[{rel} p.{n}]")
    sc = bm25(q, docs)
    out, used = [], 0
    for i in sorted(range(len(docs)), key=lambda i: -sc[i])[:top]:
        if sc[i] <= 0:
            break
        piece = f"{labels[i]} {docs[i][:1100]}"
        if used + len(piece) > limit:
            break
        out.append(piece)
        used += len(piece)
    return "\n\n".join(out)


@chat_context("study")
def chat_ctx(id, q):
    if not id.isdigit():
        return None
    with _db() as db:
        c = db.execute("select * from courses where id=?", (int(id),)).fetchone()
        dl = db.execute("select name, due from deadlines where course=? and due>=? order by due limit 8",
                        (int(id), time.time() - 86400)).fetchall() if c else []
        paths = {_twin(r["path"]) for r in db.execute("select path from items where course=? and path is not null", (int(id),))} if c else set()
        if c:
            paths |= {r["path"] for r in db.execute("select path from pages where course=? and path is not null", (int(id),))}
            for r in db.execute("select attach from assigns where course=?", (int(id),)):
                paths |= {_twin(f["path"]) for f in _json(r["attach"], [])}
    if not c:
        return None
    d = COURSES / id
    prompt = (TEACHER_NOFILES if q else TEACHER).format(name=c["name"], dir=d)
    if dl:
        prompt += "\nUpcoming deadlines for this course:\n" + "\n".join(f"- {_fmt(x['due'])}: {x['name']}" for x in dl) + "\n"
    return {"prompt": prompt, "dirs": [str(d)], "passages": _passages(id, q, paths)}


def calendar_events(start_ts: int, end_ts: int) -> list[dict]:
    """deadlines + quiz closings in [start, end] for the Calendar add-on (read-only, [] when nothing is synced yet)"""
    if not DB.exists():
        return []
    try:
        c = sqlite3.connect(f"file:{DB}?mode=ro", uri=True, timeout=5)
        c.row_factory = sqlite3.Row
        with c:
            rows = c.execute(
                "select 'study-'||d.id id, k.name cn, d.name, d.due, d.url, d.status='submitted' done, coalesce(nullif(d.kind,''),'deadline') kind "
                "from deadlines d left join courses k on k.id=d.course where d.due between ?1 and ?2 "
                "union all select 'study-q'||q.course||'-'||q.id, k.name, q.name, q.closes, q.url, 0, 'quiz' "
                "from quizzes q left join courses k on k.id=q.course where q.closes>0 and q.closes between ?1 and ?2 order by 4",
                (int(start_ts), int(end_ts))).fetchall()
        c.close()
        return [{"id": r["id"], "title": (re.sub(r"^\s*\[[^\]]*\]\s*", "", r["cn"] or "") + ": " if r["cn"] else "") + (r["name"] or ""),
                 "due": r["due"], "url": r["url"] or "", "done": bool(r["done"]), "kind": r["kind"]} for r in rows]
    except Exception:
        return []
