export default defineEventHandler(async (event) => {
  const b = (await readBody(event).catch(() => null)) ?? {}
  return agent(event, '/study/course/hide', { method: 'POST', body: { id: studyId(b.id), hidden: b.hidden === true } })
})
