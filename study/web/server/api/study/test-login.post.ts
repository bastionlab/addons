// no body = test the saved credentials (Settings -> Study); user/pass only to try others without saving
export default defineEventHandler(async (event) => {
  const b = (await readBody(event).catch(() => null)) ?? {}
  const s = (v: any) => (typeof v === 'string' ? v.slice(0, 200) : undefined)
  return agent(event, '/study/test-login', { method: 'POST', timeout: 60_000, body: { user: s(b.user), pass: s(b.pass) } })
})
