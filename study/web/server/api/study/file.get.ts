/** a synced course file's bytes (PDF, slides, ...): the agent's answer piped through, Range forwarded */
export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const { agentUrl, agentToken } = useRuntimeConfig(event)
  const qs = new URLSearchParams({ course: studyId(q.course), path: studyPath(q.path) })
  const headers: Record<string, string> = { Authorization: `Bearer ${agentToken}` }
  const range = getRequestHeader(event, 'range')
  if (range) headers.Range = range
  const ctl = new AbortController()
  event.node.req.on('close', () => ctl.abort())
  const res = await fetch(`${agentUrl}/study/file?${qs}`, { headers, signal: ctl.signal }).catch((e: any) => {
    throw createError({ statusCode: 502, statusMessage: `agent: ${e?.message}` })
  })
  if (res.status === 400 || res.status === 404) throw createError({ statusCode: res.status, statusMessage: ((await res.json().catch(() => ({}))) as any).error || 'not found' })
  if (!res.ok) throw createError({ statusCode: 502, statusMessage: `agent: HTTP ${res.status}` })
  const out: Record<string, string> = { 'Cross-Origin-Resource-Policy': 'same-origin', 'Cache-Control': 'private, no-cache', 'X-Content-Type-Options': 'nosniff' }
  for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'content-disposition']) {
    const v = res.headers.get(h)
    if (v) out[h] = v
  }
  // course files are other people's uploads: only types a browser shows safely open inline (a sandbox CSP would break Chrome's PDF viewer), the rest (html, svg, ...) download
  if (!/^(application\/pdf|image\/(png|jpe?g|gif|webp)|audio\/|video\/|text\/plain)/i.test(out['content-type'] ?? '')) out['Content-Disposition'] = 'attachment'
  setResponseStatus(event, res.status)
  setResponseHeaders(event, out)
  if (!res.body) return ''
  return sendStream(event, res.body)
})
