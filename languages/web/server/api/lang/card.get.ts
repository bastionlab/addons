export default defineEventHandler((event) => {
  const q = getQuery(event)
  return cardInfo(deckOrThrow(q.deck).def.id, String(q.k ?? '').slice(0, 64))
})
