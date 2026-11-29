/** a deck's static data (kana / kanji ~0.5 MB, vocabulary ~0.4 MB): the browse grids and lists work on it in the page */
export default defineEventHandler((event) => {
  const { def } = deckOrThrow(getQuery(event).deck)
  setHeader(event, 'cache-control', 'private, max-age=86400')
  // grammar is read through /api/lang/grammar (with the learned state); here only its outline
  if (def.kind === 'grammar') return itemsOf(def.id).map((p: any) => ({ id: p.id, lesson: p.lesson, title: p.title, summary: p.summary }))
  return itemsOf(def.id)
})
