/** the last 30 results of one game: ?game=<id> */
export default defineEventHandler(event => puzzlesHistory(getQuery(event).game))
