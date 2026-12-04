// the public Puzzles link is a dash-share link (addons/dev/share/share.mjs) with target `app:puzzles`; its control port only listens on localhost in the dashboard CT
const SHARE_TARGET = 'app:puzzles'
const ctl = <T = any>(path: string, body?: any) =>
  $fetch<T>(`http://127.0.0.1:3101${path}`, body ? { method: 'POST', body } : {}).catch((e: any) => {
    throw createError({ statusCode: e?.statusCode === 400 ? 400 : 502, statusMessage: e?.data?.error || 'dash-share is not running in the dashboard CT' })
  })

/** the active Puzzles links plus whether Funnel (the public door) is on */
export async function puzzleShareState() {
  const r = await ctl<{ links: any[], funnel: { on: boolean, host: string | null } }>('/links')
  const links = r.links.filter(l => l.target === SHARE_TARGET && l.status === 'active').map(l => ({
    id: l.id, created: l.created, uses: l.uses ?? 0, visitors: l.visitors ?? 0, lastUsed: l.lastUsed ?? null,
    url: r.funnel.host ? `https://${r.funnel.host}:8443/s/${l.token}` : null,
  }))
  return { funnel: r.funnel, links }
}

export async function puzzleShareAct(b: any) {
  if (b?.action === 'create') await ctl('/links', { target: SHARE_TARGET, label: 'Puzzles' })
  else if (b?.action === 'revoke' && typeof b.id === 'string') {
    const mine = (await puzzleShareState()).links.some(l => l.id === b.id)
    if (!mine) throw createError({ statusCode: 404, statusMessage: 'no such link' })
    await ctl('/revoke', { id: b.id })
  } else throw createError({ statusCode: 400, statusMessage: 'unknown action' })
  return puzzleShareState()
}
