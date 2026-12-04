export default defineEventHandler(event => agent(event, '/study/course', { query: { id: studyId(getQuery(event).id) } }))
