export default defineEventHandler(event => agent(event, '/study/sync', { method: 'POST', body: {}, timeout: 30_000 }))
