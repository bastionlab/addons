/** buy a hint with coins: { game, day } -> { ok, coins, cost }; 402 { error, coins, cost } when the balance is too low */
export default defineEventHandler(async (event) => {
  return puzzlesHint(await readBody(event), event)
})
