// {semester: "auto" | "all" | "WS2026" | "SS2024"}: which semester gets synced (the add-on setting `semester`)
export default defineEventHandler(async (event) => {
  const b = (await readBody(event).catch(() => null)) ?? {}
  const v = String(b.semester ?? '').trim()
  if (!/^(auto|all|(WS|SS)\d{4})$/i.test(v)) throw createError({ statusCode: 400, statusMessage: 'bad semester' })
  return agent(event, '/study/semester', { method: 'POST', body: { semester: v } })
})
