/** one language's overview: per-deck counts, lesson progress, levels, card states and activity. The queue itself is /api/lang/next */
export default defineEventHandler((event) => {
  const l = String(getQuery(event).l ?? 'ja').slice(0, 8)
  return langOverview(l)
})
