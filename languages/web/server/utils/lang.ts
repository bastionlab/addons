import { DatabaseSync } from 'node:sqlite'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { LANG_DEFS, deckDef, deckOrThrow, effLesson, isPlain, itemOf, itemsOf, maxLesson, publicLangs, type DeckKind, type HyItem, type Kanji, type Point, type Vocab } from './langData'
import { speechOk } from './langTts'

/**
 * The Languages tab (2026-11-22; started as the Kanji tab 2026-10-24): Anki-style decks per language, each deck with its own
 * daily queue and new-per-day limit. Japanese: kana, kanji, vocabulary (Genki), grammar (Genki). Scheduling is Anki's SM-2:
 * learning steps 1 m / 10 m, graduate at 1 d (Easy 4 d), ease 250 %, lapses relearn at 10 m and lose 20 % ease. Days roll over at
 * midnight Berlin (owner's pick over Anki's 04:00). State lives here in CT 104 (nightly vzdump) so every device studies the
 * same queue. Decks: server/data (kanji.json by scripts/build-kanji.py + build-kana.py, ja-vocab.json by build-vocab.py,
 * ja-grammar-*.json).
 *
 * state: new (no row) → learning → review ⇄ relearning
 * Card keys: kanji / kana as themselves, `w:<kanji>` = its write card (once the reading card graduated); vocabulary
 * `v:<id>` (word → meaning) and `vp:<id>` (meaning → word, once v: graduated); grammar `g:<pointId>` (only once the point
 * was marked learned: no new cards are drawn).
 * languages.db replaced kanji.db: its cards, reviews and settings were copied over once (kana → ja-kana, the rest ja-kanji).
 * Armenian (hy) joined 2026-11-22 and replaced the Armenian add-on's armenian.db the same way (letters + their write cards →
 * hy-alpha, words → hy-vocab). Its keys stay plain: the letter / word (`w:` + it = write card, once the reading card
 * graduated; for words the write card is typing it on the on-screen keyboard). The course "lesson" is the word pack 1-11.
 * The `languages` setting = which languages the owner learns (the page shows only those).
 */
const DIR = process.env.NOTES_DIR || '/var/lib/dash'
const db = new DatabaseSync(join(DIR, 'languages.db'))
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS cards (
    deck TEXT NOT NULL,
    k TEXT NOT NULL,
    state TEXT NOT NULL,
    due REAL NOT NULL,
    ivl INTEGER NOT NULL DEFAULT 0,
    ease REAL NOT NULL DEFAULT 2.5,
    step INTEGER NOT NULL DEFAULT 0,
    reps INTEGER NOT NULL DEFAULT 0,
    lapses INTEGER NOT NULL DEFAULT 0,
    added REAL NOT NULL,
    PRIMARY KEY (deck, k)
  );
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY,
    deck TEXT NOT NULL,
    k TEXT NOT NULL,
    ts REAL NOT NULL,
    day TEXT NOT NULL,
    rating INTEGER NOT NULL,
    was TEXT NOT NULL,
    ivl INTEGER NOT NULL,
    secs REAL,
    prev TEXT
  );
  CREATE INDEX IF NOT EXISTS reviews_day ON reviews(deck, day);
  CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
`)

const LEARN = [60, 600] // seconds
const RELEARN = [600]
const LEARN_AHEAD = 20 * 60 // like Anki: with nothing else left, learning cards due within 20 min come early
const MAX_IVL = 36500

const now = () => Date.now() / 1000
const berlinDay = (t: number) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(t)
/** the study day a moment belongs to: the Berlin calendar day */
export const studyDay = (t = now()) => berlinDay(t * 1000)
const dayNum = (d: string) => Math.floor(Date.parse(`${d}T12:00:00Z`) / 86_400_000)

// --- settings ---
export type DeckSettings = { newPerDay: number, writing?: boolean, levels?: number[], furigana?: 'after' | 'always', production?: boolean }
const DEFAULTS: Record<DeckKind, DeckSettings> = {
  kana: { newPerDay: 10, writing: true, levels: [6, 7] }, // levels 6 / 7 = hiragana / katakana; none = deck off
  kanji: { newPerDay: 10, writing: true, levels: [5, 4, 3, 2, 1] },
  alpha: { newPerDay: 10, writing: true },
  vocab: { newPerDay: 15, furigana: 'after', production: true },
  grammar: { newPerDay: 2 },
}
const DECK_DEFAULTS: Record<string, Partial<DeckSettings>> = { 'hy-vocab': { newPerDay: 10 }, 'ru-vocab': { newPerDay: 10 }, 'fr-vocab': { newPerDay: 10 } }
const readSetting = (key: string) => { try { return JSON.parse((db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as any)?.value ?? 'null') } catch { return null } }
const writeSetting = (key: string, v: unknown) => db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, JSON.stringify(v))

export function getSettings(deck: string): DeckSettings {
  const kind = deckOrThrow(deck).def.kind
  return { ...DEFAULTS[kind], ...DECK_DEFAULTS[deck], ...(readSetting(`deck:${deck}`) ?? {}) }
}
export function putSettings(deck: string, p: Partial<DeckSettings>) {
  const kind = deckOrThrow(deck).def.kind
  const cur = getSettings(deck)
  if (p.newPerDay != null) cur.newPerDay = Math.max(0, Math.min(100, Math.round(Number(p.newPerDay) || 0)))
  if ((kind === 'kana' || kind === 'kanji' || kind === 'alpha') && p.writing != null) cur.writing = !!p.writing
  if ((kind === 'kana' || kind === 'kanji') && p.levels) {
    const ok = kind === 'kana' ? [6, 7] : [5, 4, 3, 2, 1]
    const l = [...new Set(p.levels.map(Number).filter(n => ok.includes(n)))].sort((a, b) => b - a)
    if (l.length || kind === 'kana') cur.levels = l
  }
  if (kind === 'vocab') {
    if (deck === 'ja-vocab' && (p.furigana === 'after' || p.furigana === 'always')) cur.furigana = p.furigana
    if (p.production != null) cur.production = !!p.production
  }
  writeSetting(`deck:${deck}`, cur)
  return cur
}
/** the language's Genki lesson: vocabulary and grammar new cards only come from lessons up to it */
export function getLangLesson(lang: string) { return Math.max(1, Math.min(maxLesson(lang), Math.round(Number(readSetting(`lang:${lang}`)?.lesson) || 1))) }
export function putLangLesson(lang: string, n: number) {
  if (!LANG_DEFS.some(l => l.id === lang && !l.planned)) throw createError({ statusCode: 400, statusMessage: 'unknown language' })
  const v = Math.max(1, Math.min(maxLesson(lang), Math.round(Number(n) || 1)))
  writeSetting(`lang:${lang}`, { lesson: v })
  return v
}

/** the languages the owner learns (the page shows only these); ['ja'] until chosen */
export function getLanguages(): string[] {
  const v = readSetting('languages')
  const ok = (Array.isArray(v) ? v : ['ja']).filter((id: unknown) => LANG_DEFS.some(l => l.id === id && !l.planned))
  return ok.length ? ok : ['ja']
}
export function putLanguages(ids: unknown) {
  const l = [...new Set(Array.isArray(ids) ? ids.map(String) : [])].filter(id => LANG_DEFS.some(x => x.id === id && !x.planned))
  if (!l.length) throw createError({ statusCode: 400, statusMessage: 'Keep at least one language' })
  writeSetting('languages', LANG_DEFS.filter(x => l.includes(x.id)).map(x => x.id)) // registry order
  return getLanguages()
}

// --- scheduling ---
const W = 'w:', VP = 'vp:', V = 'v:', G = 'g:'
type Card = { k: string, state: string, due: number, ivl: number, ease: number, step: number, reps: number, lapses: number, added: number }
type Row = Card & { deck: string }
const getCard = (deck: string, k: string) => db.prepare('SELECT * FROM cards WHERE deck = ? AND k = ?').get(deck, k) as Row | undefined
const fresh = (k: string): Card => ({ k, state: 'new', due: 0, ivl: 0, ease: 2.5, step: 0, reps: 0, lapses: 0, added: now() })

/** the card key → [what it is made of, the sibling key, is it the write / production card] */
function parts(deck: string, k: string) {
  const def = deckDef(deck)!.def
  if (def.kind === 'grammar') { const base = k.startsWith(G) ? k.slice(G.length) : k; return { base, read: G + base, sib: '', write: false } }
  if (isPlain(def)) { const w = k.startsWith(W); const base = w ? k.slice(W.length) : k; return { base, read: base, sib: W + base, write: w } }
  const w = k.startsWith(VP); const base = k.slice(w ? VP.length : V.length); return { base, read: V + base, sib: VP + base, write: w }
}

/** Anki adds a little randomness so cards learnt together don't stay bunched forever */
function fuzz(ivl: number) {
  if (ivl < 3) return ivl
  const d = Math.max(1, Math.round(ivl * 0.05))
  return ivl - d + Math.floor(Math.random() * (2 * d + 1))
}
const clampIvl = (n: number) => Math.min(MAX_IVL, Math.max(1, Math.round(n)))

/** what each button would do: the card after the answer */
function schedule(c: Card, rating: number, t = now()): Card {
  const n = { ...c, reps: c.reps + 1 }
  const steps = c.state === 'relearning' ? RELEARN : LEARN
  const review = (ivl: number) => Object.assign(n, { state: 'review', step: 0, ivl, due: t + ivl * 86400 })

  if (c.state === 'new' || c.state === 'learning' || c.state === 'relearning') {
    const step = c.state === 'new' ? 0 : c.step
    if (rating === 1) return Object.assign(n, { state: c.state === 'new' ? 'learning' : c.state, step: 0, due: t + steps[0] })
    if (rating === 2) {
      const wait = step === 0 && steps.length > 1 ? (steps[0] + steps[1]) / 2 : steps[step]
      return Object.assign(n, { state: c.state === 'new' ? 'learning' : c.state, step, due: t + wait })
    }
    if (rating === 3 && step + 1 < steps.length) return Object.assign(n, { state: c.state === 'new' ? 'learning' : c.state, step: step + 1, due: t + steps[step + 1] })
    if (c.state === 'relearning') return review(rating === 4 ? c.ivl + 1 : c.ivl)
    return review(rating === 4 ? 4 : 1)
  }

  // review
  const late = Math.max(0, dayNum(studyDay(t)) - dayNum(studyDay(c.due)))
  if (rating === 1) {
    return Object.assign(n, { state: 'relearning', step: 0, lapses: c.lapses + 1, ease: Math.max(1.3, c.ease - 0.2), ivl: 1, due: t + RELEARN[0] })
  }
  const hard = clampIvl(Math.max(c.ivl + 1, c.ivl * 1.2))
  if (rating === 2) { n.ease = Math.max(1.3, c.ease - 0.15); return review(fuzz(hard)) }
  const good = clampIvl(Math.max(hard + 1, (c.ivl + late / 2) * c.ease))
  if (rating === 3) return review(fuzz(good))
  n.ease = c.ease + 0.15
  return review(fuzz(clampIvl(Math.max(good + 1, (c.ivl + late) * c.ease * 1.3))))
}

/** the label under each answer button: "1m", "10m", "4d", "2.1mo" */
function span(c: Card, t: number) {
  const s = c.due - t
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m`
  if (s < 86400) return `${Math.round(s / 3600)}h`
  const d = c.ivl || Math.round(s / 86400)
  if (d < 30) return `${d}d`
  if (d < 365) return `${(d / 30).toFixed(1).replace(/\.0$/, '')}mo`
  return `${(d / 365).toFixed(1).replace(/\.0$/, '')}y`
}

// --- the queue ---
const newToday = (deck: string, day: string) => (db.prepare(`SELECT COUNT(*) n FROM reviews WHERE deck = ? AND day = ? AND was = 'new'`).get(deck, day) as any).n as number

function counts(deck: string, t = now()) {
  const kind = deckOrThrow(deck).def.kind, lang = deck.split('-')[0]!
  const day = studyDay(t), s = getSettings(deck), lesson = getLangLesson(lang)
  const items = itemsOf(deck)
  const cards = db.prepare('SELECT * FROM cards WHERE deck = ?').all(deck) as Row[]
  const seen = new Set(cards.map(c => c.k))
  // the reading card has graduated → its write / production card opens up
  const graduated = new Set(cards.filter(c => c.state === 'review' && !parts(deck, c.k).write).map(c => parts(deck, c.k).base))
  let read: string[] = [], write: string[] = [], suggest: any[] = []
  if (kind === 'kana' || kind === 'kanji') {
    read = items.filter((x: Kanji) => s.levels!.includes(x.n) && !seen.has(x.k)).map((x: Kanji) => x.k)
    write = s.writing ? items.filter((x: Kanji) => graduated.has(x.k) && !seen.has(W + x.k)).map((x: Kanji) => W + x.k) : []
  } else if (kind === 'alpha') { // always available: the letters come before the word packs
    read = items.filter((x: HyItem) => !seen.has(x.id)).map((x: HyItem) => x.id)
    write = s.writing ? items.filter((x: HyItem) => graduated.has(x.id) && !seen.has(W + x.id)).map((x: HyItem) => W + x.id) : []
  } else if (kind === 'vocab') {
    const plain = isPlain(deckOrThrow(deck).def), rk = (id: string) => (plain ? id : V + id), wk = (id: string) => (plain ? W + id : VP + id)
    read = items.filter((x: Vocab) => effLesson(x.l) <= lesson && !seen.has(rk(x.id))).map((x: Vocab) => rk(x.id))
    write = s.production ? items.filter((x: Vocab) => graduated.has(x.id) && !seen.has(wk(x.id))).map((x: Vocab) => wk(x.id)) : []
  }
  const newDone = newToday(deck, day)
  // grammar draws no new cards: newPerDay is how many points are suggested (learned = marked by the owner)
  if (kind === 'grammar') {
    const left = Math.max(0, s.newPerDay - newDone)
    suggest = items.filter((x: Point) => effLesson(x.lesson) <= lesson && !seen.has(G + x.id)).slice(0, left)
      .map((x: Point) => ({ id: x.id, title: x.title, lesson: x.lesson }))
  }
  const writeOn = kind === 'vocab' ? !!s.production : kind === 'grammar' ? true : !!s.writing
  const writeOk = (c: Row) => writeOn || !parts(deck, c.k).write
  const learning = cards.filter(c => c.state === 'learning' || c.state === 'relearning')
  const due = cards.filter(c => c.state === 'review' && studyDay(c.due) <= day && writeOk(c))
  const newLeft = Math.min(read.length + write.length, Math.max(0, s.newPerDay - newDone))
  return {
    kind, day, s, lesson, cards, seen, read, write, suggest, newDone, newLeft, due,
    learnNow: learning.filter(c => c.due <= t && writeOk(c)),
    learnToday: learning.filter(c => studyDay(c.due) <= day && writeOk(c)),
  }
}

/** Anki's order: learning cards that are due, then reviews (with new cards spread among them), then learn-ahead */
export function nextCard(deck: string, t = now(), skip = '') {
  const q = counts(deck, t)
  const pick = (list: Row[]) => list.filter(c => c.k !== skip).sort((a, b) => a.due - b.due)[0]
  let card: Card | undefined = pick(q.learnNow)
  if (!card) {
    const rev = pick(q.due)
    const doneToday = (db.prepare(`SELECT COUNT(*) n FROM reviews WHERE deck = ? AND day = ? AND was = 'review'`).get(deck, q.day) as any).n as number
    // one new card every few reviews while both are left, so new cards don't all wait until the end
    const every = q.newLeft ? Math.max(1, Math.floor(q.due.length / q.newLeft)) : 0
    // new reading and new write cards take turns
    const read = q.read.find(k => k !== skip), write = q.write.find(k => k !== skip)
    const nw = !q.newLeft ? undefined : (q.newDone % 2 === 1 && write) || read || write
    if (nw && (!rev || (every && doneToday % (every + 1) === every))) card = fresh(nw)
    else card = rev
  }
  if (!card) card = pick(q.learnToday.filter(c => c.due <= t + LEARN_AHEAD))
  // the only card left is the one just answered: show it again rather than pretend we're done
  if (!card && skip) { const c = getCard(deck, skip); if (c && c.state !== 'review' && c.due <= t + LEARN_AHEAD) card = c }

  const summary = {
    new: q.kind === 'grammar' ? 0 : q.newLeft,
    learn: q.learnToday.length,
    review: q.due.length,
    // nothing to show yet but more learning steps later today
    wait: card || !q.learnToday.length ? 0 : Math.max(0, Math.round(Math.min(...q.learnToday.map(c => c.due)) - t)) || 0,
  }
  if (!card) return { card: null, ...summary }
  return { ...payload(deck, card, t, q.seen), ...summary }
}

/** a word to write instead of the lone kanji: every kanji in it must already have a card */
function wordFor(deck: string, k: string, reps: number, seen: Set<string>) {
  if (reps % 3 !== 2) return null
  // kanji cards: its kanji must be known (kana are given); kana cards: every kana in the word must be known
  const x = itemOf(deck, k) as Kanji, kana = x.n >= 6
  const ok = x.w.filter(([form]) => form.length > 1 && [...form].every(c => c === k || !(kana || /[一-鿿々]/.test(c)) || seen.has(c)))
  return ok.length ? ok[Math.floor(reps / 3) % ok.length]! : null
}

function payload(deck: string, card: Card, t: number, seen: Set<string>) {
  const kind = deckOrThrow(deck).def.kind, p = parts(deck, card.k)
  const item = itemOf(deck, p.base)
  const base = { ...item, id: card.k, lang: deck.split('-')[0], deckKind: kind, state: card.state, ivl: card.ivl, reps: card.reps, lapses: card.lapses }
  const out = kind === 'grammar'
    ? { ...base, kind: 'grammar' }
    : kind === 'vocab'
      ? { ...base, kind: p.write ? 'prod' : 'read' }
      : kind === 'alpha'
        ? { ...base, kind: p.write ? 'write' : 'read' }
        : { ...base, kind: p.write ? 'write' : 'read', word: p.write ? wordFor(deck, p.base, card.reps, seen) : null }
  return { card: out, buttons: [1, 2, 3, 4].map(r => span(schedule(card, r, t), t)) }
}

function known(deck: string, k: string) {
  const def = deckOrThrow(deck).def, kind = def.kind
  if (!itemOf(deck, parts(deck, k).base)) throw createError({ statusCode: 404, statusMessage: 'no such card' })
  // the key must be one of this deck's own forms (a Genki vocab key keeps its v: / vp: prefix, a grammar key g:)
  if ((kind === 'vocab' && !isPlain(def) && !k.startsWith(V) && !k.startsWith(VP)) || (kind === 'grammar' && !k.startsWith(G))) throw createError({ statusCode: 404, statusMessage: 'no such card' })
}

/** a card with no row yet may only be created if the queue could offer it */
function offered(deck: string, k: string) {
  const kind = deckOrThrow(deck).def.kind
  const no = () => { throw createError({ statusCode: 409, statusMessage: 'that card is not available yet' }) }
  if (kind === 'grammar') no()
  if (kind !== 'vocab') return
  const p = parts(deck, k), x = itemOf(deck, p.base) as Vocab
  if (p.write) { if (getCard(deck, p.read)?.state !== 'review') no() }
  else if (effLesson(x.l) > getLangLesson(deck.split('-')[0]!)) no()
}

export function answer(deck: string, k: string, rating: number, secs: number | null) {
  known(deck, k)
  if (![1, 2, 3, 4].includes(rating)) throw createError({ statusCode: 400, statusMessage: 'rating is 1 to 4' })
  const t = now()
  const before = getCard(deck, k)
  if (!before) offered(deck, k)
  const c = before ?? fresh(k)
  const n = schedule(c, rating, t)
  db.exec('BEGIN')
  try {
    db.prepare(`INSERT INTO cards (deck, k, state, due, ivl, ease, step, reps, lapses, added) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(deck, k) DO UPDATE SET state = excluded.state, due = excluded.due, ivl = excluded.ivl, ease = excluded.ease,
      step = excluded.step, reps = excluded.reps, lapses = excluded.lapses`)
      .run(deck, k, n.state, n.due, n.ivl, n.ease, n.step, n.reps, n.lapses, n.added)
    db.prepare('INSERT INTO reviews (deck, k, ts, day, rating, was, ivl, secs, prev) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(deck, k, t, studyDay(t), rating, c.state, n.ivl, secs, before ? JSON.stringify(before) : null)
    db.exec('COMMIT')
  } catch (e) { db.exec('ROLLBACK'); throw e }
  return nextCard(deck, t, k)
}

/** Anki's undo: the deck's last answer is taken back and its card comes up again */
export function undo(deck: string) {
  deckOrThrow(deck)
  const r = db.prepare('SELECT * FROM reviews WHERE deck = ? ORDER BY id DESC LIMIT 1').get(deck) as any
  if (!r) throw createError({ statusCode: 400, statusMessage: 'nothing to undo' })
  db.exec('BEGIN')
  try {
    if (r.prev) {
      const p = JSON.parse(r.prev) as Card
      db.prepare('UPDATE cards SET state = ?, due = ?, ivl = ?, ease = ?, step = ?, reps = ?, lapses = ? WHERE deck = ? AND k = ?')
        .run(p.state, p.due, p.ivl, p.ease, p.step, p.reps, p.lapses, deck, r.k)
    } else db.prepare('DELETE FROM cards WHERE deck = ? AND k = ?').run(deck, r.k)
    db.prepare('DELETE FROM reviews WHERE id = ?').run(r.id)
    db.exec('COMMIT')
  } catch (e) { db.exec('ROLLBACK'); throw e }
  const c = getCard(deck, r.k) ?? fresh(r.k)
  const t = now()
  return { ...nextCard(deck, t), ...payload(deck, c, t, new Set((db.prepare('SELECT k FROM cards WHERE deck = ?').all(deck) as any[]).map(x => x.k))) }
}

/** back to new (the history stays for the heatmap); both of a kanji's / word's cards */
export function forget(deck: string, k: string) {
  const p = parts(deck, k)
  if (!itemOf(deck, p.base)) throw createError({ statusCode: 404, statusMessage: 'no such card' })
  db.prepare('DELETE FROM cards WHERE deck = ? AND k IN (?, ?)').run(deck, p.read, p.sib || p.read)
  return { ok: true }
}

/** Grammar: the owner marks a point learned → its card starts (first review tomorrow); counts toward today's suggestions */
export function grammarLearn(id: string, lang = 'ja') {
  const deck = `${lang}-grammar`, k = G + id
  deckOrThrow(deck)
  if (!itemOf(deck, id)) throw createError({ statusCode: 404, statusMessage: 'no such grammar point' })
  if (getCard(deck, k)) return { ok: true }
  const item = itemOf(deck, id) as Point
  if (effLesson(item.lesson) > getLangLesson(lang)) throw createError({ statusCode: 409, statusMessage: `Reach lesson ${effLesson(item.lesson)} first` })
  const t = now()
  db.exec('BEGIN')
  try {
    db.prepare(`INSERT INTO cards (deck, k, state, due, ivl, ease, step, reps, lapses, added) VALUES (?, ?, 'review', ?, 1, 2.5, 0, 1, 0, ?)`).run(deck, k, t + 86400, t)
    db.prepare(`INSERT INTO reviews (deck, k, ts, day, rating, was, ivl, secs, prev) VALUES (?, ?, ?, ?, 3, 'new', 1, NULL, NULL)`).run(deck, k, t, studyDay(t))
    db.exec('COMMIT')
  } catch (e) { db.exec('ROLLBACK'); throw e }
  return { ok: true }
}

// --- progress ---
const status = (c: Card) => (c.state === 'review' ? (c.ivl >= 21 ? 3 : 2) : 1) // 0 new, 1 learning, 2 young (< 21 d), 3 mature

export function langOverview(langId: string) {
  const L = LANG_DEFS.find(l => l.id === langId)
  if (!L || L.planned) throw createError({ statusCode: 400, statusMessage: 'unknown language' })
  const t = now(), day = studyDay(t), lesson = getLangLesson(L.id)
  const decks: Record<string, any> = {}, levels: Record<string, any[]> = {}, state: Record<string, Record<string, number>> = {}, settings: Record<string, DeckSettings> = {}
  const forecast = Array.from({ length: 14 }, () => 0)
  for (const { id, kind } of L.decks) {
    const q = counts(id, t), items = itemsOf(id)
    settings[id] = q.s
    const st: Record<string, number> = {}
    for (const c of q.cards) {
      const p = parts(id, c.k)
      if (c.state === 'review') forecast[Math.max(0, Math.min(13, dayNum(studyDay(c.due)) - dayNum(day)))]!++
      if (p.write) continue
      st[p.base] = status(c)
    }
    state[id] = st
    const written = q.cards.filter(c => parts(id, c.k).write && c.state === 'review').length
    decks[id] = {
      kind, new: kind === 'grammar' ? q.suggest.length : q.newLeft, learn: q.learnToday.length, review: q.due.length,
      total: items.length, seen: Object.keys(st).length, mature: Object.values(st).filter(x => x === 3).length, written,
      ...(kind === 'grammar' ? { suggest: q.suggest } : {}),
    }
    if (kind === 'kana' || kind === 'kanji') {
      const lv = (kind === 'kana' ? [6, 7] : [5, 4, 3, 2, 1]).map(n => ({ n, total: 0, seen: 0, mature: 0 }))
      for (const x of items as Kanji[]) lv.find(l => l.n === x.n)!.total++
      for (const [k, s] of Object.entries(st)) { const row = lv.find(r => r.n === (itemOf(id, k) as Kanji | undefined)?.n); if (row) { row.seen++; if (s === 3) row.mature++ } }
      levels[id] = lv
    }
  }
  // Genki lesson progress: words introduced (their reading card exists) and grammar points learned, of the current lesson
  const vId = `${L.id}-vocab`, gId = `${L.id}-grammar`
  const inLesson = (deck: string, key: (x: any) => number) => itemsOf(deck).filter(x => effLesson(key(x)) === lesson)
  const vw = inLesson(vId, (x: Vocab) => x.l), gp = inLesson(gId, (x: Point) => x.lesson)
  const lessonInfo = {
    n: lesson, max: maxLesson(L.id),
    words: { introduced: vw.filter((x: Vocab) => state[vId]?.[x.id] != null).length, total: vw.length },
    grammar: { learned: gp.filter((x: Point) => state[gId]?.[x.id] != null).length, total: gp.length },
  }
  // activity across the language's decks
  const ids = L.decks.map(d => d.id), ph = ids.map(() => '?').join(',')
  const days = db.prepare(`SELECT day, COUNT(*) n, SUM(rating > 1) ok, SUM(COALESCE(secs, 0)) secs FROM reviews WHERE deck IN (${ph}) GROUP BY day ORDER BY day`).all(...ids) as any[]
  const since = dayNum(day) - 182
  const heat: Record<string, number> = {}
  for (const d of days) if (dayNum(d.day) >= since) heat[d.day] = d.n
  let streak = 0
  for (let d = dayNum(day) - (heat[day] ? 0 : 1); ; d--) {
    const s = new Date(d * 86_400_000).toISOString().slice(0, 10)
    if (!days.some(x => x.day === s)) break
    streak++
  }
  const month = db.prepare(`SELECT COUNT(*) n, SUM(rating > 1) ok FROM reviews WHERE deck IN (${ph}) AND was = 'review' AND ts > ?`).get(...ids, t - 30 * 86400) as any
  const today = days.find(d => d.day === day)
  return {
    languages: publicLangs().map(l => ({ ...l, speech: speechOk(l.id) })), enabled: getLanguages(), due: dueByLang(t),
    lang: L.id, day, lesson: lessonInfo, settings: { lesson, decks: settings },
    decks, levels, status: state, heat, streak, forecast,
    retention: month.n ? Math.round((100 * month.ok) / month.n) : null,
    today: { reviews: today?.n ?? 0, mins: Math.round((today?.secs ?? 0) / 60) },
    total: { reviews: days.reduce((s, d) => s + d.n, 0) },
  }
}

/** the cards waiting today in every language the owner learns (the Today tab's "All languages" line) */
function dueByLang(t: number) {
  const out: Record<string, number> = {}
  for (const id of getLanguages()) {
    const L = LANG_DEFS.find(l => l.id === id)!
    out[id] = L.decks.reduce((n, d) => { const q = counts(d.id, t); return n + q.learnToday.length + q.due.length + (d.kind === 'grammar' ? 0 : q.newLeft) }, 0)
  }
  return out
}

export function cardInfo(deck: string, k: string) {
  const p = parts(deck, k)
  const x = itemOf(deck, p.base)
  if (!x) throw createError({ statusCode: 404, statusMessage: 'no such card' })
  const info = (c?: Row) => c ? { state: c.state, ivl: c.ivl, ease: Math.round(c.ease * 100), reps: c.reps, lapses: c.lapses, due: c.due } : null
  const keys = [p.read, p.sib || p.read]
  const hist = db.prepare(`SELECT ts, rating, ivl, (k LIKE 'w:%' OR k LIKE 'vp:%') w FROM reviews WHERE deck = ? AND k IN (?, ?) ORDER BY id DESC LIMIT 20`).all(deck, keys[0]!, keys[1]!)
  return { ...x, card: info(getCard(deck, p.read)), write: p.sib ? info(getCard(deck, p.sib)) : null, history: hist }
}

/** the grammar page: every point with how its card is doing */
export function langGrammar(langId: string) {
  const deck = `${langId}-grammar`
  deckOrThrow(deck)
  const cards = db.prepare('SELECT * FROM cards WHERE deck = ?').all(deck) as Row[]
  const st: Record<string, any> = {}
  for (const c of cards) st[parts(deck, c.k).base] = { state: c.state, ivl: c.ivl, due: c.due, mature: c.ivl >= 21 }
  return { lesson: getLangLesson(langId), points: itemsOf(deck), status: st }
}

// --- kanji.db → languages.db, once (2026-11-22) ---
function migrate() {
  if (readSetting('migrated')) return
  const file = join(DIR, 'kanji.db')
  if (existsSync(file)) {
    const old = new DatabaseSync(file, { readOnly: true })
    try {
      const deckOf = (k: string) => ((itemOf('ja-kana', k.startsWith(W) ? k.slice(W.length) : k)) ? 'ja-kana' : 'ja-kanji')
      const cs = old.prepare('SELECT * FROM cards').all() as any[]
      const rs = old.prepare('SELECT * FROM reviews ORDER BY id').all() as any[]
      const ss: Record<string, any> = {}
      for (const r of old.prepare('SELECT key, value FROM settings').all() as any[]) try { ss[r.key] = JSON.parse(r.value) } catch {}
      const levels: number[] = ss.levels ?? [5, 4, 3, 2, 1]
      db.exec('BEGIN')
      try {
        for (const c of cs) db.prepare(`INSERT INTO cards (deck, k, state, due, ivl, ease, step, reps, lapses, added) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(deckOf(c.k), c.k, c.state, c.due, c.ivl, c.ease, c.step, c.reps, c.lapses, c.added)
        for (const r of rs) db.prepare(`INSERT INTO reviews (deck, k, ts, day, rating, was, ivl, secs, prev) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(deckOf(r.k), r.k, r.ts, r.day, r.rating, r.was, r.ivl, r.secs, r.prev)
        const shared = { ...(ss.newPerDay != null ? { newPerDay: ss.newPerDay } : {}), ...(ss.writing != null ? { writing: ss.writing } : {}) }
        const lv = levels.filter(n => n >= 1 && n <= 5)
        writeSetting('deck:ja-kana', { ...(ss.writing != null ? { writing: ss.writing } : {}), levels: [6, 7] }) // kana on, its own newPerDay default
        writeSetting('deck:ja-kanji', { ...shared, levels: lv.length ? lv : [5, 4, 3, 2, 1] })
        writeSetting('migrated', { from: 'kanji.db', cards: cs.length, reviews: rs.length, at: now() })
        db.exec('COMMIT')
      } catch (e) { db.exec('ROLLBACK'); throw e }
    } catch (e) { console.error('languages: kanji.db migration failed, will retry on the next start', e) } finally { old.close() }
  } else writeSetting('migrated', { from: null }) // no kanji.db at all: a fresh install
}
migrate()

// --- armenian.db (the old Armenian add-on) → languages.db, once (2026-11-22) ---
// Read-only: armenian.db is never modified (it has a WAL; the copy runs in one transaction together with the marker, so it is
// all-or-nothing and an error just retries on the next start). Keys stay as they were: a letter → hy-alpha, a word → hy-vocab,
// `w:` + either = its write card. Old newPerDay (30) goes to hy-alpha; the lesson becomes the highest word pack already started.
function migrateHy() {
  if (readSetting('migrated-hy')) return
  const file = join(DIR, 'armenian.db')
  if (!existsSync(file)) { writeSetting('migrated-hy', { from: null }); return } // nothing to bring over
  if (!itemsOf('hy-alpha').length || !itemsOf('hy-vocab').length) return // data not loaded: wait, never mark it done
  const old = new DatabaseSync(file, { readOnly: true })
  try {
    const deckOf = (k: string) => { const b = k.startsWith(W) ? k.slice(W.length) : k; return itemOf('hy-alpha', b) ? 'hy-alpha' : itemOf('hy-vocab', b) ? 'hy-vocab' : '' }
    const cs = old.prepare('SELECT * FROM cards').all() as any[]
    const rs = old.prepare('SELECT * FROM reviews ORDER BY id').all() as any[]
    const ss: Record<string, any> = {}
    for (const r of old.prepare('SELECT key, value FROM settings').all() as any[]) try { ss[r.key] = JSON.parse(r.value) } catch {}
    db.exec('BEGIN')
    try {
      let cards = 0, reviews = 0, skipped = 0, pack = 1
      for (const c of cs) {
        const deck = deckOf(c.k)
        if (!deck) { skipped++; continue }
        db.prepare(`INSERT OR IGNORE INTO cards (deck, k, state, due, ivl, ease, step, reps, lapses, added) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(deck, c.k, c.state, c.due, c.ivl, c.ease, c.step, c.reps, c.lapses, c.added)
        cards++
        if (deck === 'hy-vocab') pack = Math.max(pack, (itemOf(deck, c.k.startsWith(W) ? c.k.slice(W.length) : c.k) as HyItem).g || 1)
      }
      for (const r of rs) {
        const deck = deckOf(r.k)
        if (!deck) continue
        db.prepare(`INSERT INTO reviews (deck, k, ts, day, rating, was, ivl, secs, prev) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(deck, r.k, r.ts, r.day, r.rating, r.was, r.ivl, r.secs, r.prev)
        reviews++
      }
      if (ss.newPerDay != null || ss.writing != null)
        writeSetting('deck:hy-alpha', { ...(ss.newPerDay != null ? { newPerDay: Math.max(0, Math.min(100, Math.round(Number(ss.newPerDay) || 0))) } : {}), ...(ss.writing != null ? { writing: !!ss.writing } : {}) })
      if (pack > 1) writeSetting('lang:hy', { lesson: pack })
      if (cards && readSetting('languages') == null) writeSetting('languages', ['ja', 'hy'])
      writeSetting('migrated-hy', { from: 'armenian.db', cards, reviews, skipped, at: now() })
      db.exec('COMMIT')
    } catch (e) { db.exec('ROLLBACK'); throw e }
  } catch (e) { console.error('languages: armenian.db migration failed, will retry on the next start', e) } finally { old.close() }
}
migrateHy()
