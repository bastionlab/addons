/** ids and paths that go to the agent: ISIS course ids are numbers, file paths are relative to the course's folder */
export const studyId = (v: unknown) => {
  const s = String(v ?? '')
  if (!/^[A-Za-z0-9_.-]{1,40}$/.test(s)) throw createError({ statusCode: 400, statusMessage: 'bad course id' })
  return s
}
export const studyPath = (v: unknown) => {
  const s = String(v ?? '')
  if (!s || s.length > 400 || s.startsWith('/') || s.includes('\0') || s.includes('\\') || s.split('/').some(p => p === '..')) throw createError({ statusCode: 400, statusMessage: 'bad file path' })
  return s
}
