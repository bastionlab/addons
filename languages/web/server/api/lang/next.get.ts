/** the card to study next in a deck (the queue is decided here, so every device studies the same one) */
export default defineEventHandler(event => nextCard(deckOrThrow(getQuery(event).deck).def.id))
