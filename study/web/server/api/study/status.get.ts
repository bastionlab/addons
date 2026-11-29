// {configured, logged_in, syncing, last_sync (epoch|null), last_error, courses}; cheap, safe to poll
export default defineEventHandler(event => agent(event, '/study/status'))
