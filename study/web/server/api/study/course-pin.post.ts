// a pinned course is synced even when it is not in the chosen semester
export default defineEventHandler(async (event) => {
  const b = (await readBody(event).catch(() => null)) ?? {}
  return agent(event, '/study/course/pin', { method: 'POST', body: { id: studyId(b.id), pinned: b.pinned === true } })
})
