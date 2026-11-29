import { CHESS_PUZZLES } from '../../utils/chessData'
import { rngFor } from '../../../app/utils/puzzles/rng'
import { isDay, isRandomDay } from '../../../app/utils/puzzles/registry'

/**
 * The day's Chess puzzles: ?level=easy|medium|hard&day=YYYY-MM-DD (or the random pseudo day `r-<seed>`). The Lichess excerpt
 * (CC0, ~330 KB) stays on the server; the page gets just the 3 puzzles of the day, picked with rngFor('chess:<level>', day).
 * Each puzzle: { id, fen, moves (UCI, moves[0] is the opponent's move), rating, themes }.
 */
const PER_DAY = 3
const rows: Record<string, string[][]> = {}
function pool(level: string) {
  return rows[level] ??= (CHESS_PUZZLES[level as keyof typeof CHESS_PUZZLES] ?? '').split('\n').filter(Boolean).map(l => l.split('|'))
}

export default defineEventHandler((event) => {
  const q = getQuery(event)
  const level = String(q.level ?? 'medium'), day = String(q.day ?? '')
  if (!(level in CHESS_PUZZLES)) throw createError({ statusCode: 400, statusMessage: 'bad level' })
  if (!isDay(day) && !isRandomDay(day)) throw createError({ statusCode: 400, statusMessage: 'bad day' })
  const all = pool(level), rng = rngFor(`chess:${level}`, day)
  const picked = new Set<number>()
  while (picked.size < PER_DAY) picked.add(rng.int(all.length))
  return [...picked].map((i) => {
    const [id, fen, moves, rating, themes] = all[i]!
    return { id, fen, moves: moves!.split(' '), rating: Number(rating), themes: (themes ?? '').split(',').filter(Boolean) }
  })
})
