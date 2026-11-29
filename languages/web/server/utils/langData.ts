import kanjiJson from '../data/kanji.json'
// @ts-expect-error virtual module: server/data/<lang>-alpha.json + <lang>-vocab.json + <lang>-grammar-*.json, collected in web/nuxt.config.ts
import files from '#lang-data'

/**
 * The Languages registry (2026-11-22): which languages exist and which decks each one has. A new language = its data
 * files in server/data (<lang>-alpha.json, <lang>-vocab.json, <lang>-grammar-*.json) + one entry in LANG_DEFS (+ the TTS code).
 * Decks (kinds): kana and kanji (Japanese only, kanji.json: n 6 / 7 = hiragana / katakana, 5 → 1 = JLPT), alpha (an alphabet:
 * letters + write cards), vocab and grammar. Russian (ru, 2026-11-22) is built the same way as Armenian: ru-alpha (33 letters), ru-vocab
 * (`g` = word pack 1-11; ids are the plain word, the display field `ru` carries stress marks U+0301), ru-grammar. Armenian (hy, 2026-11-22, ported from the Armenian add-on): hy-alpha (38 letters),
 * hy-vocab (532 words, `g` = word pack 1-11 = the course lesson), hy-grammar; its card keys are the plain letter / word
 * (`w:` + it = write card) exactly as the old armenian.db had them (`plain` decks).
 * Vocabulary: Genki word list from the Genki Study Resources (MIT, github.com/SethClydesdale/genki-study-resources),
 * built by scripts/build-vocab.py. Grammar points come from ja-grammar-*.json.
 */
export type Kanji = { k: string, n: number, s: number, m: string[], on: string[], kun: string[], w: [string, string, string][] }
export type Vocab = { id: string, l: number, cat: string, ja: string, r: string, ru?: [string, string | null][] | string, en: string }
export type Exercise = { type: 'choice' | 'fill' | 'order', q: string, options?: string[], a: string, tokens?: string[], why?: string }
/** a grammar example: t = the sentence in the language (files may still say `ja`), tr = optional transliteration */
export type Example = { t: string, en: string, tr?: string }
export type Point = { id: string, lesson: number, title: string, summary: string, explain: string, examples: Example[], exercises: Exercise[] }
/** hy / ru: letters (t 'l') and words (t 'w'); `l` = its word pack (the lesson); `f` = the display form (the file's `hy` / `ru`;
 *  a Russian word keeps its stress marks U+0301 there, its id does not) */
export type HyItem = { id: string, t: 'l' | 'w', g: number, l: number, f: string, hy?: string, tr: string, en: string[], cat: string, ex: [string, string, string] | null }
export type DeckKind = 'kana' | 'kanji' | 'alpha' | 'vocab' | 'grammar'
/** plain: card keys are the item's own id (write card `w:` + id) instead of the vocab `v:` / `vp:` prefixes */
export type DeckDef = { id: string, kind: DeckKind, plain?: boolean }
export type LangDef = { id: string, name: string, native: string, tts: string, planned?: boolean, course?: 'genki' | 'pack', decks: DeckDef[] }

const ja = (kind: DeckKind): DeckDef => ({ id: `ja-${kind}`, kind })
export const DECK = kanjiJson as Kanji[] // kana + kanji (stroke order and TTS use it too)
const DATA = files as Record<string, any[]>
// grammar is optional: a language without grammar files simply has no Grammar deck
const hasGrammar = (lang: string) => Object.keys(DATA).some(f => f.startsWith(`${lang}-grammar`))
export const LANG_DEFS: LangDef[] = [
  { id: 'ja', name: 'Japanese', native: '日本語', tts: 'ja', course: 'genki', decks: [ja('kana'), ja('kanji'), ja('vocab'), ja('grammar')] },
  { id: 'hy', name: 'Armenian', native: 'Հայերեն', tts: 'hy', course: 'pack', decks: [
    { id: 'hy-alpha', kind: 'alpha' }, { id: 'hy-vocab', kind: 'vocab', plain: true }, ...(hasGrammar('hy') ? [{ id: 'hy-grammar', kind: 'grammar' as const }] : []),
  ] },
  { id: 'ru', name: 'Russian', native: 'Русский', tts: 'ru', course: 'pack', decks: [
    { id: 'ru-alpha', kind: 'alpha' }, { id: 'ru-vocab', kind: 'vocab', plain: true }, ...(hasGrammar('ru') ? [{ id: 'ru-grammar', kind: 'grammar' as const }] : []),
  ] },
  // French (2026-11-29): a pack course in the Latin script, so no alphabet deck; fr-vocab nouns carry their article in `fr`
  { id: 'fr', name: 'French', native: 'Français', tts: 'fr', course: 'pack', decks: [
    { id: 'fr-vocab', kind: 'vocab', plain: true }, ...(hasGrammar('fr') ? [{ id: 'fr-grammar', kind: 'grammar' as const }] : []),
  ] },
]
/** the deck keeps its cards under the plain item id (kana, kanji, alphabets, Armenian words); the Genki vocab uses v: / vp: */
export const isPlain = (def: DeckDef) => def.kind === 'kana' || def.kind === 'kanji' || def.kind === 'alpha' || !!def.plain

const defOf = new Map<string, { lang: LangDef, def: DeckDef }>()
for (const lang of LANG_DEFS) for (const def of lang.decks) defOf.set(def.id, { lang, def })
export const deckDef = (deck: string) => defOf.get(deck)
export const deckOrThrow = (deck: unknown) => {
  const d = defOf.get(String(deck))
  if (!d || d.lang.planned) throw createError({ statusCode: 400, statusMessage: `unknown deck: ${String(deck).slice(0, 20)}` })
  return d
}

const eff = (l: number) => Math.max(l, 1) // lesson 0 (greetings) counts as part of lesson 1
export const effLesson = eff

function build(lang: LangDef, kind: DeckKind): any[] {
  if (kind === 'kana') return lang.id === 'ja' ? DECK.filter(x => x.n >= 6) : []
  if (kind === 'kanji') return lang.id === 'ja' ? DECK.filter(x => x.n <= 5) : []
  const face = (x: any) => x.hy ?? x.ru ?? x.fr // the display field of a pack-course file
  if (kind === 'alpha') return ((DATA[`${lang.id}-alpha`] ?? []) as any[]).map(x => ({ ...x, l: 0, f: face(x) }))
  if (kind === 'vocab') return lang.course === 'pack' ? ((DATA[`${lang.id}-vocab`] ?? []) as any[]).map(x => ({ ...x, l: x.g, f: face(x) })) : (DATA[`${lang.id}-vocab`] ?? []) as Vocab[]
  const seen = new Set<string>(), out: Point[] = []
  for (const f of Object.keys(DATA).filter(f => f.startsWith(`${lang.id}-grammar`)).sort())
    for (const p of DATA[f]!) if (p?.id && !seen.has(p.id)) { seen.add(p.id); out.push({ ...p, examples: (p.examples ?? []).map((e: any) => ({ ...e, t: e.t ?? e.ja })) }) }
  return out.sort((a, b) => eff(a.lesson) - eff(b.lesson)) // stable: file order inside a lesson
}

const ITEMS = new Map<string, any[]>()
const BY = new Map<string, Map<string, any>>()
for (const [id, { lang, def }] of defOf) {
  const items = build(lang, def.kind)
  ITEMS.set(id, items)
  BY.set(id, new Map(items.map(x => [def.kind === 'kana' || def.kind === 'kanji' ? x.k : x.id, x])))
}
export const itemsOf = (deck: string) => ITEMS.get(deck) ?? []
/** an item by its base key (the kanji / kana itself, or the vocab / grammar id) */
export const itemOf = (deck: string, base: string) => BY.get(deck)?.get(base)
export const maxLesson = (lang: string) => Math.max(1, ...(LANG_DEFS.find(l => l.id === lang)?.decks ?? []).flatMap(d => (d.kind === 'vocab' || d.kind === 'grammar' ? itemsOf(d.id).map(x => eff(x.l ?? x.lesson)) : [])))
/** every grammar example sentence (read-out allowlist) */
export const allPoints = (lang: string) => itemsOf(`${lang}-grammar`) as Point[]
export const publicLangs = () => LANG_DEFS.map(l => ({ id: l.id, name: l.name, native: l.native, planned: !!l.planned, course: l.course ?? 'genki', decks: l.decks, maxLesson: l.planned ? 0 : maxLesson(l.id) }))
