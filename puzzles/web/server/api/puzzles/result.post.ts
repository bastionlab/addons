/** save a finished game: { game, day, solved, attempts, score, detail } (upsert per game + day) */
export default defineEventHandler(async (event) => {
  return puzzlesSave(await readBody(event), !!event.context.share)
})
