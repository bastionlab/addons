export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const q = typeof query.q === 'string' ? query.q.normalize('NFC') : ''
  const code = ttsLang(q)
  if (!code) throw createError({ statusCode: 404, statusMessage: 'Not in the deck' })
  let audio: Buffer
  try { audio = await ttsGet(q, code) } catch (e: any) { throw createError({ statusCode: 502, statusMessage: e?.message || 'Speech unavailable' }) }
  setHeader(event, 'content-type', 'audio/mpeg')
  setHeader(event, 'cache-control', 'private, max-age=31536000, immutable')
  return audio
})
