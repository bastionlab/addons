import { randomBytes } from 'node:crypto'

/** a double tap on the button must not make two chats: concurrent calls for a course share one job */
const making = new Map<string, Promise<{ id: string }>>()

/** the course's teacher chat: the newest chat tagged study:<id>, made on first use. The page opens it at /chat?c=<id>. */
export default defineEventHandler(async (event) => {
  const b = (await readBody(event).catch(() => null)) ?? {}
  const id = studyId(b.course)
  const ctx = `study:${id}`
  if (!okChatCtx(ctx)) throw createError({ statusCode: 400, statusMessage: 'bad course id' })
  const running = making.get(ctx)
  if (running) return running
  const job = (async () => {
    const r = await agent<{ course?: { id: string, name: string, short?: string } }>(event, '/study/course', { query: { id } })
    const course = r?.course
    if (!course) throw createError({ statusCode: 404, statusMessage: 'course not found' })
    const have = findChatByCtx(ctx)
    if (have) return { id: have.id as string }
    const now = Date.now()
    const label = String(course.short || course.name || id)
    const chat = {
      id: randomBytes(5).toString('hex').slice(0, 8), title: `Teacher · ${label}`.slice(0, 60), at: now, turns: [],
      engine: 'claude', folder: label.slice(0, 24), ctx,
    }
    const put = putChat(chat.id, now, JSON.stringify(chat))
    if (!put.ok) throw createError({ statusCode: 500, statusMessage: `could not create the chat (${put.reason})` })
    return { id: chat.id }
  })()
  making.set(ctx, job)
  try { return await job } finally { making.delete(ctx) }
})
