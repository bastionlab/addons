/** every write to the language decks; the action is allowlisted and each argument rebuilt */
const ACTIONS = ['answer', 'undo', 'forget', 'settings', 'grammar-learn', 'lesson', 'languages'] as const
type Action = typeof ACTIONS[number]

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const action = String(body?.action ?? '').slice(0, 20) as Action
  if (!ACTIONS.includes(action)) throw createError({ statusCode: 400, statusMessage: `unknown action: ${action}` })
  if (action === 'lesson') {
    const lang = String(body.lang ?? 'ja').slice(0, 8)
    return { lesson: putLangLesson(lang, body.delta != null ? getLangLesson(lang) + Math.round(Number(body.delta) || 0) : Number(body.lesson)) }
  }
  if (action === 'languages') return { languages: putLanguages(body.languages) }
  if (action === 'grammar-learn') return grammarLearn(String(body.k ?? '').replace(/^g:/, '').slice(0, 60), String(body.lang ?? 'ja').slice(0, 8))
  const deck = deckOrThrow(body.deck).def.id
  if (action === 'undo') return undo(deck)
  if (action === 'settings') {
    return putSettings(deck, {
      ...(body.newPerDay != null ? { newPerDay: Number(body.newPerDay) || 0 } : {}),
      ...(Array.isArray(body.levels) ? { levels: body.levels.slice(0, 7) } : {}),
      ...(body.writing != null ? { writing: body.writing === true } : {}),
      ...(body.furigana != null ? { furigana: body.furigana === 'always' ? 'always' : 'after' } : {}),
      ...(body.production != null ? { production: body.production === true } : {}),
    })
  }
  // a card key: the kanji / kana (`w:` + it for the write card), `v:<id>` / `vp:<id>` for vocabulary, `g:<id>` for grammar
  const k = String(body.k ?? '').slice(0, 64)
  if (action === 'forget') return forget(deck, k)
  const secs = Number(body.secs)
  return answer(deck, k, Math.round(Number(body.rating)), secs > 0 && secs < 3600 ? Math.round(secs * 10) / 10 : null)
})
