/** owner only: { action: 'create' } makes a link (no expiry, reusable), { action: 'revoke', id } ends one */
export default defineEventHandler(async event => puzzleShareAct(await readBody(event)))
