/** the grammar page: every point (explanation, examples, exercises) and which ones are learned */
export default defineEventHandler(event => langGrammar(String(getQuery(event).l ?? 'ja').slice(0, 8)))
