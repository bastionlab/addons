/**
 * A compact chess rules engine for the Chess puzzles game: FEN, legal moves (castling, en passant, promotion), check and
 * mate, UCI moves. Squares are 0..63 in FEN order (0 = a8, 7 = h8, 56 = a1, 63 = h1); pieces are FEN letters (upper = white).
 */
export type Color = 'w' | 'b'
export interface Pos { board: (string | null)[], turn: Color, castle: string, ep: number, half: number, full: number }
export interface Move { from: number, to: number, promo?: string }

const FILES = 'abcdefgh'
export const sqName = (s: number) => FILES[s & 7]! + (8 - (s >> 3))
export const sqOf = (name: string) => (8 - Number(name[1])) * 8 + FILES.indexOf(name[0]!)
export const uciOf = (m: Move) => sqName(m.from) + sqName(m.to) + (m.promo ?? '')
export const colorOf = (p: string): Color => (p === p.toUpperCase() ? 'w' : 'b')
export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

export function parseFen(fen: string): Pos {
  const [pl, tn = 'w', ca = '-', ep = '-', hm = '0', fm = '1'] = fen.trim().split(/\s+/)
  const board: (string | null)[] = []
  for (const ch of pl!) {
    if (ch === '/') continue
    if (ch >= '1' && ch <= '8') for (let i = 0; i < Number(ch); i++) board.push(null)
    else board.push(ch)
  }
  if (board.length !== 64) throw new Error('bad FEN')
  return { board, turn: tn === 'b' ? 'b' : 'w', castle: ca === '-' ? '' : ca, ep: ep === '-' ? -1 : sqOf(ep), half: Number(hm) || 0, full: Number(fm) || 1 }
}

export function toFen(p: Pos): string {
  const rows: string[] = []
  for (let r = 0; r < 8; r++) {
    let s = '', n = 0
    for (let f = 0; f < 8; f++) {
      const c = p.board[r * 8 + f]
      if (c) { if (n) s += n; n = 0; s += c } else n++
    }
    rows.push(s + (n || ''))
  }
  return `${rows.join('/')} ${p.turn} ${p.castle || '-'} ${p.ep < 0 ? '-' : sqName(p.ep)} ${p.half} ${p.full}`
}

const KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]
const KG = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]
const BD = [[1, 1], [1, -1], [-1, 1], [-1, -1]]
const RD = [[1, 0], [-1, 0], [0, 1], [0, -1]]

/** is `sq` attacked by a piece of colour `by` */
export function attacked(b: (string | null)[], sq: number, by: Color): boolean {
  const f = sq & 7, r = sq >> 3
  const at = (ff: number, rr: number) => (ff < 0 || ff > 7 || rr < 0 || rr > 7 ? null : b[rr * 8 + ff]!)
  const up = by === 'w' ? 'P' : 'p'
  const pr = by === 'w' ? r + 1 : r - 1 // a white pawn attacks from the rank below it (higher index)
  if (at(f - 1, pr) === up || at(f + 1, pr) === up) return true
  const kn = by === 'w' ? 'N' : 'n', kg = by === 'w' ? 'K' : 'k'
  for (const [df, dr] of KN) if (at(f + df!, r + dr!) === kn) return true
  for (const [df, dr] of KG) if (at(f + df!, r + dr!) === kg) return true
  const q = by === 'w' ? 'Q' : 'q', bi = by === 'w' ? 'B' : 'b', ro = by === 'w' ? 'R' : 'r'
  for (const [dirs, pc] of [[BD, bi], [RD, ro]] as const) {
    for (const [df, dr] of dirs) {
      let ff = f + df, rr = r + dr
      while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) {
        const x = b[rr * 8 + ff]
        if (x) { if (x === pc || x === q) return true; break }
        ff += df; rr += dr
      }
    }
  }
  return false
}

const other = (c: Color): Color => (c === 'w' ? 'b' : 'w')
const kingSq = (b: (string | null)[], c: Color) => b.indexOf(c === 'w' ? 'K' : 'k')
export const inCheck = (p: Pos, c: Color = p.turn) => { const k = kingSq(p.board, c); return k >= 0 && attacked(p.board, k, other(c)) }

/** pseudo-legal moves (own king may be left in check) */
function pseudo(p: Pos): Move[] {
  const out: Move[] = []
  const me = p.turn, b = p.board
  const add = (from: number, to: number, promo?: string) => out.push(promo ? { from, to, promo } : { from, to })
  for (let s = 0; s < 64; s++) {
    const pc = b[s]
    if (!pc || colorOf(pc) !== me) continue
    const f = s & 7, r = s >> 3, t = pc.toLowerCase()
    if (t === 'p') {
      const d = me === 'w' ? -1 : 1, start = me === 'w' ? 6 : 1, last = me === 'w' ? 0 : 7
      const push = (to: number) => { if ((to >> 3) === last) for (const q of 'qrbn') add(s, to, q); else add(s, to) }
      const r1 = r + d
      if (r1 < 0 || r1 > 7) continue
      if (!b[r1 * 8 + f]) {
        push(r1 * 8 + f)
        if (r === start && !b[(r + 2 * d) * 8 + f]) add(s, (r + 2 * d) * 8 + f)
      }
      for (const df of [-1, 1]) {
        const ff = f + df
        if (ff < 0 || ff > 7) continue
        const to = r1 * 8 + ff, x = b[to]
        if ((x && colorOf(x) !== me) || to === p.ep) push(to)
      }
    } else if (t === 'n' || t === 'k') {
      for (const [df, dr] of t === 'n' ? KN : KG) {
        const ff = f + df!, rr = r + dr!
        if (ff < 0 || ff > 7 || rr < 0 || rr > 7) continue
        const x = b[rr * 8 + ff]
        if (!x || colorOf(x) !== me) add(s, rr * 8 + ff)
      }
      if (t === 'k') { // castling: empty between, king not in / through check
        const home = me === 'w' ? 60 : 4, rk = me === 'w' ? 'R' : 'r', en = other(me)
        if (s === home && !attacked(b, s, en)) {
          if (p.castle.includes(me === 'w' ? 'K' : 'k') && b[home + 3] === rk && !b[home + 1] && !b[home + 2] && !attacked(b, home + 1, en) && !attacked(b, home + 2, en)) add(s, home + 2)
          if (p.castle.includes(me === 'w' ? 'Q' : 'q') && b[home - 4] === rk && !b[home - 1] && !b[home - 2] && !b[home - 3] && !attacked(b, home - 1, en) && !attacked(b, home - 2, en)) add(s, home - 2)
        }
      }
    } else {
      for (const [df, dr] of t === 'b' ? BD : t === 'r' ? RD : [...BD, ...RD]) {
        let ff = f + df!, rr = r + dr!
        while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) {
          const x = b[rr * 8 + ff]
          if (!x) add(s, rr * 8 + ff)
          else { if (colorOf(x) !== me) add(s, rr * 8 + ff); break }
          ff += df!; rr += dr!
        }
      }
    }
  }
  return out
}

/** play a move (assumed legal or pseudo-legal): returns the new position */
export function applyMove(p: Pos, m: Move): Pos {
  const b = p.board.slice()
  const pc = b[m.from]!, t = pc.toLowerCase(), me = colorOf(pc)
  const cap = b[m.to]
  let ep = -1
  b[m.from] = null
  if (t === 'p' && m.to === p.ep && !cap) b[m.to + (me === 'w' ? 8 : -8)] = null // en passant
  if (t === 'p' && Math.abs(m.to - m.from) === 16) ep = (m.from + m.to) / 2
  b[m.to] = m.promo ? (me === 'w' ? m.promo.toUpperCase() : m.promo.toLowerCase()) : pc
  if (t === 'k' && Math.abs(m.to - m.from) === 2) { // castling: move the rook
    const rk = b[m.to > m.from ? m.to + 1 : m.to - 2]
    b[m.to > m.from ? m.to + 1 : m.to - 2] = null
    b[m.to > m.from ? m.to - 1 : m.to + 1] = rk!
  }
  let castle = p.castle
  const strip = (s: number) => { if (s === 60) castle = castle.replace(/[KQ]/g, ''); if (s === 4) castle = castle.replace(/[kq]/g, ''); if (s === 63) castle = castle.replace('K', ''); if (s === 56) castle = castle.replace('Q', ''); if (s === 7) castle = castle.replace('k', ''); if (s === 0) castle = castle.replace('q', '') }
  strip(m.from); strip(m.to)
  return { board: b, turn: other(p.turn), castle, ep, half: t === 'p' || cap ? 0 : p.half + 1, full: p.full + (p.turn === 'b' ? 1 : 0) }
}

/** all legal moves of the side to move */
export function legalMoves(p: Pos): Move[] {
  return pseudo(p).filter((m) => { const n = applyMove(p, m); return !inCheck(n, p.turn) })
}

export const legalFrom = (p: Pos, sq: number) => legalMoves(p).filter(m => m.from === sq)
export const isMate = (p: Pos) => inCheck(p) && legalMoves(p).length === 0

export function parseUci(u: string): Move {
  return { from: sqOf(u.slice(0, 2)), to: sqOf(u.slice(2, 4)), ...(u[4] ? { promo: u[4] } : {}) }
}

/** the legal move matching a UCI string (promotion letter included), or null */
export function findUci(p: Pos, u: string): Move | null {
  const m = parseUci(u)
  return legalMoves(p).find(x => x.from === m.from && x.to === m.to && (x.promo ?? '') === (m.promo ?? '')) ?? null
}

/** the position after a UCI move, or null when it is not legal */
export function applyUci(p: Pos, u: string): Pos | null {
  const m = findUci(p, u)
  return m ? applyMove(p, m) : null
}

export function perft(p: Pos, depth: number): number {
  if (depth === 0) return 1
  const ms = legalMoves(p)
  if (depth === 1) return ms.length
  let n = 0
  for (const m of ms) n += perft(applyMove(p, m), depth - 1)
  return n
}
