import { createHash } from 'node:crypto'
import { execFile } from 'node:child_process'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { DECK, LANG_DEFS, allPoints, itemsOf, type HyItem, type Vocab } from './langData'

/**
 * Read-out audio (2026-10-27, widened 2026-11-22): Google Translate TTS, fetched once per distinct text and kept on disk in
 * CT 104 (<NOTES_DIR>/tts/<code>/<sha1>.mp3), so every later play is a file read. Only text from the decks can be asked
 * for (kana, readings and example words, Genki vocabulary, grammar example sentences): this is not a proxy.
 * Russian (ru, 2026-11-22): Google, like Japanese; the stress marks (U+0301) of the display form are stripped before the allowlist
 * check, the cache key and the request, so "молоко" and "молоко́" are one clip.
 * Armenian (hy): Google has no hy voice, so it is read by Microsoft's Edge voice through edge-tts (venv /opt/lang-tts, set up by
 * the add-on's install.sh), cached the same way. Microsoft dropped hy-AM-AnahitNeural from the voice list in 2026, so
 * speechOk('hy') checks the list and the page hides the speaker buttons while the voice is missing.
 */
const TTS_ROOT = join(process.env.NOTES_DIR || '/var/lib/dash', 'tts')
/** the text as it is cached and checked: NFC, without the stress marks (U+0301) a Russian word carries in the decks */
const plain = (s: string) => s.normalize('NFC').replace(/\u0301/g, '').replace(/ \((?:m|f)\)$/, '') // + the (m) / (f) tag of French elided nouns
const TTS_OK = new Map<string, string>() // plain text → language code
for (const c of DECK) {
  if (c.n >= 6) TTS_OK.set(c.k, 'ja')
  for (const r of [...c.on, ...c.kun]) { const t = r.replace(/[.-]/g, ''); if (t) TTS_OK.set(t, 'ja') }
  for (const [w, r] of c.w) { TTS_OK.set(w, 'ja'); TTS_OK.set(r, 'ja') }
}
for (const lang of LANG_DEFS) {
  for (const v of itemsOf(`${lang.id}-vocab`) as (Vocab & HyItem)[]) {
    if (v.f) { TTS_OK.set(plain(v.f), lang.tts); if (v.ex?.[0]) TTS_OK.set(plain(v.ex[0]), lang.tts) }
    else { TTS_OK.set(v.ja, lang.tts); TTS_OK.set(v.r, lang.tts) }
  }
  for (const a of itemsOf(`${lang.id}-alpha`) as HyItem[]) { TTS_OK.set(plain(a.id), lang.tts); if (a.ex?.[0]) TTS_OK.set(plain(a.ex[0]), lang.tts) }
  for (const p of allPoints(lang.id)) for (const e of p.examples ?? []) if (e?.t) TTS_OK.set(plain(e.t), lang.tts)
}
const EDGE: Record<string, string> = { hy: 'hy-AM-AnahitNeural' } // languages read by edge-tts instead of Google
const EDGE_BIN = process.env.LANG_TTS_BIN || '/opt/lang-tts/bin/edge-tts'
// does Edge still offer the voice? null = not asked yet (treated as yes); asked at start and then hourly
let edgeVoices: string | null = null
function probeEdge() {
  execFile(EDGE_BIN, ['--list-voices'], { timeout: 20_000, maxBuffer: 1 << 20 }, (err, out) => { if (err) setTimeout(probeEdge, 60_000).unref(); else edgeVoices = out })
}
if (Object.keys(EDGE).length) { probeEdge(); setInterval(probeEdge, 3600_000).unref() }
/** can this language be read out right now (the page hides the speaker buttons when not) */
export const speechOk = (code: string) => !EDGE[code] || edgeVoices === null || edgeVoices.includes(EDGE[code]!)
const ttsFlight = new Map<string, Promise<Buffer>>()

/** the language code to read q in, or '' when q is not in any deck */
export const ttsLang = (q: string) => (q && q.length <= 200 ? TTS_OK.get(plain(q)) ?? '' : '')

async function ttsEdge(q: string, code: string, file: string): Promise<Buffer> {
  const tmp = `${file}.edge.mp3`
  await new Promise<void>((resolve, reject) => {
    // execFile, no shell; --text=… so a text can never be read as an option
    execFile(EDGE_BIN, ['--voice', EDGE[code]!, `--text=${q}`, '--write-media', tmp], { timeout: 25_000 }, (err, _o, stderr) => {
      err ? reject(new Error(`edge-tts: ${String(stderr || err.message).trim().split('\n').pop()}`)) : resolve()
    })
  })
  const buf = await readFile(tmp)
  await rm(tmp, { force: true })
  if (buf.length <= 500) throw new Error('edge-tts: empty audio')
  return buf
}

async function ttsFetch(q: string, code: string): Promise<Buffer> {
  const r = await fetch(`https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(code)}&q=${encodeURIComponent(q)}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36', 'Referer': 'https://translate.google.com/' },
    signal: AbortSignal.timeout(8000),
  })
  const buf = Buffer.from(await r.arrayBuffer())
  if (!r.ok || !(r.headers.get('content-type') || '').includes('audio/mpeg') || buf.length <= 500)
    throw new Error(`Google TTS ${r.status} ${r.headers.get('content-type') || ''} ${buf.length} B`)
  return buf
}

/** cached mp3 for an allowed text; concurrent asks for the same text share one fetch */
export async function ttsGet(q: string, code: string): Promise<Buffer> {
  q = plain(q) // the clip is for the plain text: the same file whether or not the caller sent stress marks
  const file = join(TTS_ROOT, code, `${createHash('sha1').update(q).digest('hex')}.mp3`)
  try { return await readFile(file) } catch {}
  let p = ttsFlight.get(file)
  if (!p) {
    p = (async () => {
      await mkdir(join(TTS_ROOT, code), { recursive: true })
      return EDGE[code] ? ttsEdge(q, code, file) : ttsFetch(q, code)
    })().then(async (b) => {
      await writeFile(`${file}.tmp`, b)
      await rename(`${file}.tmp`, file)
      return b
    }).finally(() => ttsFlight.delete(file))
    ttsFlight.set(file, p)
  }
  return p
}
