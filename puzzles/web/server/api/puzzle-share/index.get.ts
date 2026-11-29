/** owner only (not under /api/puzzles/, which a share link may reach): the public Puzzles links and the Funnel state */
export default defineEventHandler(() => puzzleShareState())
