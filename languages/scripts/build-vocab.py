#!/usr/bin/env python3
"""Builds web/server/data/ja-vocab.json: the Genki I + II vocabulary (3rd edition), one entry per word.
Source: Genki Study Resources (github.com/SethClydesdale/genki-study-resources, MIT), the "Genki_All_Vocabulary" Anki deck
on genki.sixfalls.me. Downloaded into a fresh temp dir and read as plain sqlite (collection.anki2).
Entry: {id: "v" + first 10 hex of sha1(ja|r|en) (stable across rebuilds; a collision gets a -2 suffix), l: lesson, cat, ja: written form, r: full kana reading, ru: [[text, ruby|null], ...] (only with
furigana), en}. Run: python3 -I addons/languages/scripts/build-vocab.py
"""
import hashlib, html, json, os, re, shutil, sqlite3, tempfile, urllib.request, zipfile

URL = 'https://genki.sixfalls.me/resources/tools/decks/lessons-3rd/Genki_All_Vocabulary.apkg'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web', 'server', 'data', 'ja-vocab.json')
RUBY = re.compile(r'<ruby>(.*?)<rt>(.*?)</rt></ruby>', re.S)
TAG = re.compile(r'<[^>]+>')

def plain(s):
    return re.sub(r'\s+', ' ', html.unescape(TAG.sub('', s))).strip()

def split_ja(s):
    """-> ru segments [[text, rt|None], ...]; plain text between ruby elements is kept as-is"""
    seg, at = [], 0
    for m in RUBY.finditer(s):
        if m.start() > at: seg.append([plain(s[at:m.start()]), None])
        seg.append([plain(m.group(1)), plain(m.group(2))])
        at = m.end()
    if at < len(s): seg.append([plain(s[at:]), None])
    return [x for x in seg if x[0]]

def cat_of(tags):
    t = tags.split()
    lesson = next(int(x.split('-')[1]) for x in t if x.startswith('lesson-'))
    rest = [x for x in t if x != 'Genki' and not x.startswith('lesson-')]
    kind, name = (rest[0], ' '.join(rest[1:])) if len(rest) > 1 else ('Vocabulary', 'Other')
    name = name.replace('_', ' ')
    return lesson, ('Kanji: ' + name if kind == 'Kanji_Vocabulary' else name)

tmp = tempfile.mkdtemp(prefix='genki-vocab-')
try:
    f = os.path.join(tmp, 'deck.apkg')
    req = urllib.request.Request(URL, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60) as r, open(f, 'wb') as o: shutil.copyfileobj(r, o)
    with zipfile.ZipFile(f) as z: z.extract('collection.anki2', tmp)
    db = sqlite3.connect(os.path.join(tmp, 'collection.anki2'))
    rows = db.execute('SELECT flds, tags FROM notes ORDER BY id').fetchall()
finally:
    shutil.rmtree(tmp, ignore_errors=True)

items, seen = [], set()
rows.sort(key=lambda r: cat_of(r[1])[0])  # lesson order first, so a repeat keeps its earliest lesson
for flds, tags in rows:
    jp, en = flds.split('\x1f')[:2]
    lesson, cat = cat_of(tags)
    seg = split_ja(jp)
    ja = ''.join(t for t, _ in seg)
    r = ''.join(rt or t for t, rt in seg)
    en = plain(en)
    if (ja, r, en) in seen: continue
    seen.add((ja, r, en))
    items.append({'l': lesson, 'cat': cat, 'ja': ja, 'r': r, **({'ru': seg} if any(rt for _, rt in seg) else {}), 'en': en})

count, ids = {}, set()
for x in items:
    count[x['l']] = count.get(x['l'], 0) + 1
    h = 'v' + hashlib.sha1(f"{x['ja']}|{x['r']}|{x['en']}".encode('utf8')).hexdigest()[:10]
    x['id'], n = h, 1
    while x['id'] in ids:
        n += 1
        x['id'] = f'{h}-{n}'
    ids.add(x['id'])
out = [{'id': x['id'], 'l': x['l'], 'cat': x['cat'], 'ja': x['ja'], 'r': x['r'], **({'ru': x['ru']} if 'ru' in x else {}), 'en': x['en']} for x in items]
with open(OUT, 'w', encoding='utf8') as o: json.dump(out, o, ensure_ascii=False, separators=(',', ':'))
print(len(rows), 'notes ->', len(out), 'words, lessons', min(count), '-', max(count), '->', os.path.normpath(OUT))
