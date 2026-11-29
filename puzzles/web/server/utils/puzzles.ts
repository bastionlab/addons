import { DatabaseSync } from 'node:sqlite'
import { join } from 'node:path'
import { PUZZLE_GAMES, gameMeta, parseGameKey, isDay, shiftDay } from '../../app/utils/puzzles/registry'

/**
 * The Puzzles tab: one row per game and day (`results`), written when a game ends. Puzzle content is never stored:
 * the page generates it from (game id + day), so every device gets the same puzzle and past days can be replayed.
 * Days are plain `YYYY-MM-DD`; "today" is the server's Europe/Berlin day so all devices agree.
 * Coins are global: `wallet` (one row) + `ledger` (every change). The first solve of a (game, day) pays a reward,
 * a hint costs its game's price; the server decides every number, the page only shows them.
 * Difficulty levels: the `game` column holds the game KEY from the registry (`queens` = medium, `queens:hard`). The
 * registry (`PUZZLE_GAMES[].levels`) is the only list of games and levels, nothing here has its own. Old rows are
 * plain ids = medium, so no migration. Streaks and "done today" count a day when ANY level of a game was solved.
 */
export interface PuzzleRow { game: string, day: string, solved: number, attempts: number, score: number, detail: string, updated: number }

const DIR = process.env.NOTES_DIR || '/var/lib/dash'
const db = new DatabaseSync(join(DIR, 'puzzles.db'))
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS results (
    game TEXT NOT NULL,
    day TEXT NOT NULL,
    solved INTEGER NOT NULL,
    attempts INTEGER NOT NULL,
    score INTEGER NOT NULL,
    detail TEXT NOT NULL DEFAULT '{}',   -- small JSON (share text, answer)
    updated INTEGER NOT NULL,
    PRIMARY KEY (game, day)
  );
  CREATE TABLE IF NOT EXISTS wallet (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    coins INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS ledger (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    delta INTEGER NOT NULL,
    reason TEXT NOT NULL,                -- start | solve | hint
    game TEXT NOT NULL DEFAULT '',
    day TEXT NOT NULL DEFAULT ''
  );
  CREATE INDEX IF NOT EXISTS ledger_solve ON ledger (reason, game, day);
`)

/** a new wallet starts with a few coins so the first hints are free of grind */
const START_COINS = 20
if (db.prepare('INSERT OR IGNORE INTO wallet (id, coins) VALUES (1, ?)').run(START_COINS).changes) {
  db.prepare('INSERT INTO ledger (ts, delta, reason) VALUES (?, ?, ?)').run(Date.now(), START_COINS, 'start')
}

/** coins a hint costs per game (anything not listed: HINT_DEFAULT) */
const HINT_DEFAULT = 6
const HINT_COSTS: Record<string, number> = {
  'wordle': 8, 'quordle': 8, 'crossword-mini': 8, 'crossword': 8, 'connections': 8, 'capital-quiz': 8, 'outline-guess': 8,
  'quiz-knowledge': 8, 'quiz-science': 8, 'quiz-history': 8, 'quiz-travel': 8,
  'bridges': 6, 'queens': 6, 'sudoku': 6, 'sudoku-mini': 6, 'nonogram': 6, 'takuzu': 6, 'minesweeper': 6,
  'anagram': 5,
  'memory-match': 4, 'sliding-3x3': 4, 'higher-lower': 4, 'lights-out': 4, 'hangman': 4,
}
export const puzzlesHintCosts = () => Object.fromEntries(PUZZLE_GAMES.map(g => [g.id, HINT_COSTS[g.id] ?? HINT_DEFAULT]))

/** reward for the first solve: today's puzzle pays 10 + 2 per streak day (capped at 10 days), archive days a flat 10 */
export const PUZZLE_REWARDS = { base: 10, perStreak: 2, maxStreak: 10, archive: 10 }
export const puzzlesReward = (streak: number, isToday: boolean) =>
  isToday ? { total: PUZZLE_REWARDS.base + PUZZLE_REWARDS.perStreak * Math.min(streak, PUZZLE_REWARDS.maxStreak), bonus: PUZZLE_REWARDS.perStreak * Math.min(streak, PUZZLE_REWARDS.maxStreak) }
    : { total: PUZZLE_REWARDS.archive, bonus: 0 }

export const puzzlesCoins = () => (db.prepare('SELECT coins FROM wallet WHERE id = 1').get() as { coins: number }).coins

/** change the balance and log it (callers run this inside their own transaction when they check first) */
function move(delta: number, reason: string, game = '', day = '') {
  db.prepare('UPDATE wallet SET coins = coins + ? WHERE id = 1').run(delta)
  db.prepare('INSERT INTO ledger (ts, delta, reason, game, day) VALUES (?, ?, ?, ?, ?)').run(Date.now(), delta, reason, game, day)
}

const bad = (m: string) => createError({ statusCode: 400, statusMessage: m })

export const puzzlesToday = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' })

/** consecutive solved days ending today (or yesterday while today is not played) */
export function puzzlesStreak(solvedDays: Set<string>, today: string): number {
  let d = solvedDays.has(today) ? today : shiftDay(today, -1)
  let n = 0
  while (solvedDays.has(d)) { n++; d = shiftDay(d, -1) }
  return n
}

/** longest run of consecutive solved days */
export function puzzlesBest(days: string[]): number {
  const s = new Set(days)
  let best = 0
  for (const d of days) {
    if (s.has(shiftDay(d, -1))) continue // not the start of a run
    let n = 0, x = d
    while (s.has(x)) { n++; x = shiftDay(x, 1) }
    best = Math.max(best, n)
  }
  return best
}

/** the rows of one game over all its levels (the plain id and `<id>:<level>`) */
const ofGame = <T extends { game: string }>(rows: T[], id: string) => rows.filter(r => r.game === id || r.game.startsWith(`${id}:`))
const levelOf = (key: string) => key.split(':')[1] ?? 'medium'

export function puzzlesOverview() {
  const today = puzzlesToday()
  const rows = db.prepare('SELECT game, day, solved, attempts, score FROM results').all() as unknown as Pick<PuzzleRow, 'game' | 'day' | 'solved' | 'attempts' | 'score'>[]
  const games = PUZZLE_GAMES.map((g) => {
    const mine = ofGame(rows, g.id)
    const solved = mine.filter(r => r.solved).map(r => r.day)
    const todays = mine.filter(r => r.day === today)
    // any level solved today counts (the best one is shown); otherwise a failed attempt
    const order = g.levels ?? ['medium']
    const won = todays.filter(r => r.solved).sort((a, b) => order.indexOf(levelOf(b.game)) - order.indexOf(levelOf(a.game)))[0]
    const t = won ?? todays[0]
    return {
      id: g.id, name: g.name, kind: g.kind,
      ...(g.levels ? { levels: g.levels } : {}),
      today: t ? { solved: !!t.solved, attempts: t.attempts, score: t.score, ...(g.levels ? { level: levelOf(t.game) } : {}) } : null,
      streak: puzzlesStreak(new Set(solved), today),
      best: puzzlesBest(solved),
    }
  })
  return { today, games, coins: puzzlesCoins(), hintCosts: puzzlesHintCosts(), rewards: PUZZLE_REWARDS }
}

function checkGameDay(b: any, share = false) {
  const p = parseGameKey(b?.game)
  if (!p) throw bad('unknown game or level')
  if (!isDay(b?.day)) throw bad('bad day')
  if (b.day > shiftDay(puzzlesToday(), 1)) throw bad('day is in the future')
  // a share-link visitor (public) may only play the last 60 days, not backfill the archive
  if (share && b.day < shiftDay(puzzlesToday(), -60)) throw bad('day is too old for a shared link')
  return { game: p.key, id: p.game.id, day: b.day as string }
}

export function puzzlesSave(b: any, share = false) {
  const { game, id, day } = checkGameDay(b, share)
  const attempts = Number(b.attempts), score = Number(b.score)
  if (!Number.isFinite(attempts) || !Number.isFinite(score)) throw bad('bad numbers')
  const detail = JSON.stringify(b.detail ?? {})
  if (detail.length > 2048) throw bad('detail too large')
  const solved = b.solved === true || b.solved === 1 ? 1 : 0
  const today = puzzlesToday()
  // streak = any level of the game
  const solvedDays = new Set((db.prepare("SELECT day FROM results WHERE (game = ? OR game LIKE ?) AND solved = 1").all(id, `${id}:%`) as { day: string }[]).map(r => r.day))
  const old = db.prepare('SELECT solved, score FROM results WHERE game = ? AND day = ?').get(game, day) as { solved: number, score: number } | undefined
  const none = (kept = false) => ({ ok: true, ...(kept ? { kept: true } : {}), earned: 0, coins: puzzlesCoins(), streak: puzzlesStreak(solvedDays, today), bonus: 0 })

  // a replay that fails must not wipe a day that was solved; one that solves again must not replace a better score
  if (old?.solved && !solved) return none(true)
  if (old?.solved && solved) {
    const better = gameMeta(id)!.high ? score >= old.score : score <= old.score
    if (!better) return none(true)
  }

  let earned = 0, bonus = 0, streak = puzzlesStreak(solvedDays, today)
  db.exec('BEGIN')
  try {
    db.prepare(`INSERT INTO results (game, day, solved, attempts, score, detail, updated) VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(game, day) DO UPDATE SET solved = excluded.solved, attempts = excluded.attempts, score = excluded.score, detail = excluded.detail, updated = excluded.updated`)
      .run(game, day, solved, Math.round(attempts), Math.round(score), detail, Date.now())
    // coins: only the first solve of (game, day), ever (the ledger remembers it even if a result row is replaced)
    const paid = db.prepare("SELECT 1 FROM ledger WHERE reason = 'solve' AND game = ? AND day = ?").get(game, day)
    // restore = the page re-sent a finish it loaded from a saved board (level / day switch): sync the row, never pay
    if (solved && !old?.solved && !paid && b.restore !== true) {
      solvedDays.add(day)
      streak = puzzlesStreak(solvedDays, today)
      const r = puzzlesReward(streak, day === today)
      earned = r.total; bonus = r.bonus
      move(earned, 'solve', game, day)
    }
    db.exec('COMMIT')
  } catch (e) { db.exec('ROLLBACK'); throw e }
  return { ok: true, earned, coins: puzzlesCoins(), streak, bonus }
}

/** buy a hint: { game, day } -> { ok, coins, cost }, or 402 { error, coins, cost } when the balance is too low */
export function puzzlesHint(b: any, event?: any) {
  const { game, id, day } = checkGameDay(b, !!event?.context?.share)
  const cost = puzzlesHintCosts()[id]!
  db.exec('BEGIN IMMEDIATE')
  try {
    const coins = puzzlesCoins()
    if (coins < cost) {
      db.exec('ROLLBACK')
      if (event) setResponseStatus(event, 402)
      return { error: 'not enough coins', coins, cost }
    }
    move(-cost, 'hint', game, day)
    db.exec('COMMIT')
  } catch (e) { db.exec('ROLLBACK'); throw e }
  return { ok: true, coins: puzzlesCoins(), cost }
}

export function puzzlesHistory(game: unknown) {
  const p = parseGameKey(game)
  if (!p) throw bad('unknown game or level')
  const rows = db.prepare('SELECT day, solved, attempts, score, detail FROM results WHERE game = ? ORDER BY day DESC LIMIT 30').all(p.key) as unknown as Omit<PuzzleRow, 'game' | 'updated'>[]
  return rows.map(r => ({ day: r.day, solved: !!r.solved, attempts: r.attempts, score: r.score, detail: JSON.parse(r.detail || '{}') }))
}
