<script setup lang="ts">
import { applyMove, applyUci, colorOf, inCheck, isMate, legalMoves, parseFen, parseUci, sqName, uciOf, type Move, type Pos } from '../../utils/puzzles/chess'
import { pieceArt } from '../../utils/puzzles/chessPieces'
import { burst, shake } from '../../utils/puzzles/fx'
import { gameKey } from '../../utils/puzzles/registry'

/**
 * Chess puzzles (Lichess database, CC0): 3 puzzles per day and level, fetched from /api/puzzles/chess (the data stays on the
 * server). `moves[0]` is the opponent's move (auto-played), then the player's move, the reply, ... Any move that gives
 * checkmate counts as right. A wrong move is shown for a moment, taken back and counted as a mistake. Tap a piece, then a
 * square; on a computer pieces can also be dragged. Save: which puzzle (`n`), how many right moves in it (`k`).
 */
interface Puz { id: string, fen: string, moves: string[], rating: number, themes: string[] }
type Res = PuzzleResult & { summary: string }
const props = defineProps<{ day: string, level?: string }>()
const emit = defineEmits<{ finish: [r: PuzzleResult] }>()
const { t } = useI18n()
const key = gameKey('chess', props.level)
const st = usePuzzleState(key, props.day, () => ({ n: 0, k: 0, mistakes: 0, hints: 0, hintAt: '', per: [] as number[], res: null as Res | null }))
useFinish(st, emit)

const puz = ref<Puz[] | null>(null)
const failed = ref(false)
const pos = shallowRef<Pos | null>(null) // the position on the board (not always replayable from the list: an own mate may differ from it)
const ghost = shallowRef<Pos | null>(null) // a wrong move shown for a moment
const ply = ref(0) // how many of the listed moves were played
const last = ref<Move | null>(null)
const sel = ref(-1)
const busy = ref(true)
const wrong = ref<Move | null>(null)
const note = ref('')
const noteTone = ref<'ok' | 'warn' | 'bad'>('warn')
const slide = ref<Move | null>(null) // the move whose piece glides in
const promo = ref<Move | null>(null) // a promotion waiting for its piece
const boardEl = ref<HTMLElement | null>(null)

const cur = computed(() => puz.value?.[st.n] ?? null)
const total = computed(() => puz.value?.length ?? 3)
const done = computed(() => !!st.res)
const me = computed(() => (cur.value ? (parseFen(cur.value.fen).turn === 'w' ? 'b' : 'w') : 'w')) // the FEN is before the opponent's move
const flip = computed(() => me.value === 'b')
const shown = computed(() => ghost.value ?? pos.value)
const myTurn = computed(() => !!pos.value && !busy.value && !done.value && pos.value.turn === me.value)
const legal = computed(() => (pos.value && myTurn.value ? legalMoves(pos.value) : []))
const targets = computed(() => new Set(legal.value.filter(m => m.from === sel.value).map(m => m.to)))
const checkSq = computed(() => (shown.value && inCheck(shown.value) ? shown.value.board.indexOf(shown.value.turn === 'w' ? 'K' : 'k') : -1))
const hintSq = computed(() => {
  if (!cur.value || !myTurn.value || st.hintAt !== `${st.n}:${st.k}`) return -1
  const u = cur.value.moves[ply.value]
  return u ? parseUci(u).from : -1
})
const canHint = computed(() => myTurn.value && hintSq.value < 0)
const order = computed(() => Array.from({ length: 64 }, (_, d) => (flip.value ? 63 - d : d))) // display cell -> square

const timers: ReturnType<typeof setTimeout>[] = []
const later = (fn: () => void, ms: number) => { timers.push(setTimeout(fn, ms)) }
onBeforeUnmount(() => timers.forEach(clearTimeout))
const setNote = (s: string, tone: 'ok' | 'warn' | 'bad' = 'warn') => { note.value = s; noteTone.value = tone }

async function load() {
  failed.value = false
  try { puz.value = await $fetch<Puz[]>('/api/puzzles/chess', { query: { level: props.level ?? 'medium', day: props.day } }) } catch { failed.value = true; return }
  begin()
}
onMounted(load)

/** set up the board of puzzle `st.n` at `st.k` right moves (the opponent's first move is played with a short delay) */
function begin() {
  const p = cur.value
  if (!p) return
  let b = parseFen(p.fen)
  last.value = null; sel.value = -1; wrong.value = null; ghost.value = null; promo.value = null; slide.value = null
  const upTo = Math.min(p.moves.length, st.res ? p.moves.length : st.k > 0 ? 2 * st.k + 1 : 0)
  let n = 0
  for (; n < upTo; n++) { const nx = applyUci(b, p.moves[n]!); if (!nx) break; last.value = parseUci(p.moves[n]!); b = nx }
  pos.value = b; ply.value = n
  if (st.res) { busy.value = true; return }
  if (n >= p.moves.length) { busy.value = true; solved(); return } // the puzzle was finished just before a reload
  if (n === 0) { busy.value = true; setNote(t('puzzles.chess.opp'), 'warn'); later(() => play(p.moves[0]!), 650); return }
  busy.value = false
  setNote(t('puzzles.chess.find', { c: t(me.value === 'w' ? 'puzzles.chess.white' : 'puzzles.chess.black') }))
}

/** play a listed move on the board with the glide animation */
function play(u: string) {
  const m = parseUci(u), p = pos.value
  if (!p) return
  slide.value = m; last.value = m
  pos.value = applyMove(p, m)
  ply.value++
  busy.value = false
  setNote(t('puzzles.chess.find', { c: t(me.value === 'w' ? 'puzzles.chess.white' : 'puzzles.chess.black') }))
}

function tap(sq: number) {
  if (!myTurn.value || promo.value) return
  const p = pos.value!
  if (sel.value >= 0 && targets.value.has(sq)) {
    const ms = legal.value.filter(m => m.from === sel.value && m.to === sq)
    if (ms.length > 1) { promo.value = { from: sel.value, to: sq }; return } // a promotion: pick the piece
    attempt(ms[0]!)
    return
  }
  const pc = p.board[sq]
  sel.value = pc && colorOf(pc) === me.value && sel.value !== sq ? sq : -1
}

function pickPromo(piece: string) {
  const m = promo.value
  promo.value = null
  if (m) attempt({ ...m, promo: piece })
}

function attempt(m: Move) {
  const p = pos.value, c = cur.value
  if (!p || !c) return
  sel.value = -1
  const next = applyMove(p, m)
  if (uciOf(m) === c.moves[ply.value] || isMate(next)) { right(m, next); return }
  // wrong: show it for a moment, then take it back
  st.mistakes++
  st.per[st.n] = (st.per[st.n] ?? 0) + 1
  busy.value = true; wrong.value = m; ghost.value = next
  setNote(t('puzzles.chess.wrong'), 'bad')
  navigator.vibrate?.(30)
  if (boardEl.value) shake(boardEl.value)
  later(() => { ghost.value = null; wrong.value = null; busy.value = false; setNote(t('puzzles.chess.retry', { c: t(me.value === 'w' ? 'puzzles.chess.white' : 'puzzles.chess.black') })) }, 800)
}

function right(m: Move, next: Pos) {
  const c = cur.value!
  slide.value = m; last.value = m
  pos.value = next
  ply.value++; st.k++; st.hintAt = ''
  busy.value = true
  navigator.vibrate?.(10)
  if (isMate(next) || ply.value >= c.moves.length) { solved(); return }
  setNote(t('puzzles.chess.good'), 'ok')
  later(() => { const u = c.moves[ply.value]; if (u) play(u); else solved() }, 520)
}

function solved() {
  setNote(t('puzzles.chess.solved'), 'ok')
  if (boardEl.value) burst(boardEl.value, { color: '--ok', count: 14, spread: 80 })
  navigator.vibrate?.([20, 40, 20])
  if (st.n < total.value - 1) {
    later(() => { st.n++; st.k = 0; st.hintAt = ''; begin() }, 1100)
    return
  }
  later(() => {
    const m = st.mistakes, h = st.hints
    st.res = {
      solved: true, attempts: m + 1, score: m,
      summary: m || h ? t('puzzles.chess.sumMiss', { m, h }) : t('puzzles.chess.sumClean'),
      detail: { level: props.level ?? 'medium', mistakes: m, hints: h, per: st.per.slice() },
    }
  }, 700)
}

function hint() {
  if (!canHint.value) return
  st.hints++
  st.hintAt = `${st.n}:${st.k}`
  sel.value = -1
  setNote(t('puzzles.chess.hinted'), 'warn')
}

// --- desktop drag (mouse only: on touch a drag would scroll the page, tap-tap is the way) ---
const drag = ref<{ from: number, x: number, y: number, x0: number, y0: number, size: number, moved: boolean } | null>(null)
let skipClick = 0
function down(e: PointerEvent, sq: number) {
  if (e.pointerType !== 'mouse' || e.button !== 0 || !myTurn.value || promo.value) return
  const pc = pos.value!.board[sq]
  if (!pc || colorOf(pc) !== me.value || !boardEl.value) return
  drag.value = { from: sq, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, size: boardEl.value.getBoundingClientRect().width / 8, moved: false }
  boardEl.value.setPointerCapture(e.pointerId)
}
function move(e: PointerEvent) {
  const d = drag.value
  if (!d) return
  d.x = e.clientX; d.y = e.clientY
  if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 6) { d.moved = true; sel.value = d.from }
}
function up(e: PointerEvent) {
  const d = drag.value, el = boardEl.value
  drag.value = null
  if (!d || !el) return
  el.releasePointerCapture?.(e.pointerId)
  const r = el.getBoundingClientRect()
  const col = Math.floor((e.clientX - r.left) / r.width * 8), row = Math.floor((e.clientY - r.top) / r.height * 8)
  if (col < 0 || col > 7 || row < 0 || row > 7) { sel.value = -1; return }
  const sq = order.value[row * 8 + col]!
  if (sq === d.from) return // a plain click: the click handler selects it
  skipClick = Date.now()
  sel.value = d.from
  tap(sq)
  if (!promo.value && sel.value === d.from) sel.value = -1
}
function click(sq: number) {
  if (Date.now() - skipClick < 80) return
  tap(sq)
}

const label = (sq: number) => {
  const pc = shown.value?.board[sq]
  return pc ? t('puzzles.chess.cell', { sq: sqName(sq), p: t(`puzzles.chess.piece.${pc.toLowerCase()}`), c: t(colorOf(pc) === 'w' ? 'puzzles.chess.white' : 'puzzles.chess.black') }) : sqName(sq)
}
/** glide-in offsets (in squares) for the piece that just moved */
const slideVars = (sq: number) => {
  const m = slide.value
  if (!m || m.to !== sq || wrong.value) return undefined
  const f = flip.value ? -1 : 1
  return { '--dx': ((m.from & 7) - (m.to & 7)) * f, '--dy': ((m.from >> 3) - (m.to >> 3)) * f }
}
const promoPieces = computed(() => ['q', 'r', 'b', 'n'].map(x => (me.value === 'w' ? x.toUpperCase() : x)))
</script>

<template>
  <div class="ch">
    <PuzzlesStage
      :stats="[{ label: $t('puzzles.chess.puzzle'), value: `${Math.min(st.n + 1, total)}/${total}` }, { label: $t('puzzles.chess.mistakes'), value: st.mistakes, tone: st.mistakes ? 'bad' : undefined }, { label: $t('puzzles.chess.rating'), value: cur?.rating ?? '-' }]"
      :msg="failed ? $t('puzzles.loadError') : note" :tone="failed ? 'bad' : noteTone"
    >
      <template #actions>
        <PuzzlesHintButton :game="key" :day="day" :disabled="!canHint" @bought="hint" />
      </template>

      <div v-if="shown" ref="boardEl" class="ch-board" :class="{ locked: !myTurn }" role="grid" :aria-label="$t('puzzles.chess.board')" @pointermove="move" @pointerup="up" @pointercancel="drag = null">
        <button
          v-for="(sq, d) in order" :key="sq" type="button" class="ch-sq" role="gridcell" :aria-label="label(sq)" :tabindex="myTurn ? 0 : -1"
          :class="[((sq >> 3) + (sq & 7)) % 2 ? 'dk' : 'lt', {
            last: last && (last.from === sq || last.to === sq), sel: sel === sq, tgt: targets.has(sq), cap: targets.has(sq) && !!shown.board[sq],
            chk: checkSq === sq, hint: hintSq === sq, bad: wrong && wrong.to === sq, glide: !!slideVars(sq), src: drag?.moved && drag.from === sq,
          }]"
          :style="slideVars(sq)" @click="click(sq)" @pointerdown="down($event, sq)"
        >
          <span v-if="(d & 7) === 0" class="ch-rank" aria-hidden="true">{{ 8 - (sq >> 3) }}</span>
          <span v-if="d >> 3 === 7" class="ch-file" aria-hidden="true">{{ 'abcdefgh'[sq & 7] }}</span>
          <svg v-if="shown.board[sq]" class="ch-pc" :class="colorOf(shown.board[sq]!)" viewBox="0 0 45 45" aria-hidden="true">
            <path v-for="(a, i) in pieceArt(shown.board[sq]!).fill" :key="`f${i}`" :d="a" />
            <path v-for="(a, i) in pieceArt(shown.board[sq]!).line" :key="`l${i}`" :d="a" class="ln" />
          </svg>
        </button>

        <div v-if="promo" class="ch-promo" role="dialog" :aria-label="$t('puzzles.chess.promote')" @click.self="promo = null">
          <div class="ch-pick">
            <button v-for="x in promoPieces" :key="x" type="button" class="ch-pp" :aria-label="$t(`puzzles.chess.piece.${x.toLowerCase()}`)" @click="pickPromo(x.toLowerCase())">
              <svg class="ch-pc" :class="colorOf(x)" viewBox="0 0 45 45" aria-hidden="true">
                <path v-for="(a, i) in pieceArt(x).fill" :key="`f${i}`" :d="a" />
                <path v-for="(a, i) in pieceArt(x).line" :key="`l${i}`" :d="a" class="ln" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div v-else-if="failed" class="ch-fail"><button type="button" class="btn sm" @click="load">{{ $t('puzzles.retry') }}</button></div>
      <div v-else class="ch-board ch-load" aria-busy="true" />

    </PuzzlesStage>

    <svg
      v-if="drag?.moved && shown?.board[drag.from]" class="ch-pc ch-ghost" :class="colorOf(shown.board[drag.from]!)" viewBox="0 0 45 45" aria-hidden="true"
      :style="{ left: `${drag.x - drag.size / 2}px`, top: `${drag.y - drag.size / 2}px`, width: `${drag.size}px`, height: `${drag.size}px` }"
    >
      <path v-for="(a, i) in pieceArt(shown.board[drag.from]!).fill" :key="`f${i}`" :d="a" />
      <path v-for="(a, i) in pieceArt(shown.board[drag.from]!).line" :key="`l${i}`" :d="a" class="ln" />
    </svg>
  </div>
</template>

<style scoped>
.ch { width: 100%; }
.ch-board {
  position: relative; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); width: 100%; aspect-ratio: 1; box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--text) 78%, transparent); border-radius: var(--radius-sm); overflow: hidden; touch-action: manipulation; user-select: none; -webkit-user-select: none;
}
.ch-load { background: var(--panel-2); }
.ch-fail { display: grid; place-items: center; width: 100%; aspect-ratio: 1; }
.ch-sq {
  position: relative; display: grid; place-items: center; min-width: 0; padding: 0; border: 0; border-radius: 0; font: inherit; color: var(--text); cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ch-sq.lt { background: color-mix(in srgb, var(--text) 16%, var(--panel)); }
.ch-sq.dk { background: color-mix(in srgb, var(--accent) 42%, var(--panel)); }
.ch-sq.last { background: color-mix(in srgb, var(--warn) 42%, var(--panel)); }
.ch-sq.sel { background: color-mix(in srgb, var(--accent) 70%, var(--panel)); }
.ch-sq.bad { background: color-mix(in srgb, var(--bad) 65%, var(--panel)); }
.ch-sq.chk { background: radial-gradient(circle, var(--bad) 18%, color-mix(in srgb, var(--bad) 35%, transparent) 62%, transparent 82%), color-mix(in srgb, var(--text) 16%, var(--panel)); }
.ch-sq.hint::before { content: ''; position: absolute; inset: 3px; border: 2px dashed var(--warn); border-radius: 6px; pointer-events: none; z-index: 3; }
.ch-sq.tgt::after { content: ''; position: absolute; width: 30%; height: 30%; border-radius: 50%; background: color-mix(in srgb, var(--text) 38%, transparent); pointer-events: none; z-index: 3; }
.ch-sq.tgt.cap::after { width: 86%; height: 86%; background: none; border: 3px solid color-mix(in srgb, var(--text) 38%, transparent); box-sizing: border-box; }
.ch-sq.glide { z-index: 2; }
.ch-sq.src .ch-pc { opacity: .35; }
.ch-sq:focus-visible { outline: 2px solid var(--accent); outline-offset: -3px; z-index: 4; }
.ch-board.locked .ch-sq { cursor: default; }
.ch-rank, .ch-file { position: absolute; font-size: clamp(8px, 2.3vw, 11px); font-weight: 700; line-height: 1; opacity: .7; pointer-events: none; z-index: 1; }
.ch-rank { top: 3px; left: 3px; }
.ch-file { right: 3px; bottom: 2px; }

.ch-pc { position: relative; z-index: 1; width: 90%; height: 90%; stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; pointer-events: none; }
.ch-pc.w { fill: white; stroke: black; }
.ch-pc.b { fill: color-mix(in srgb, black 88%, white); stroke: color-mix(in srgb, white 72%, black); }
.ch-pc .ln { fill: none; }
.ch-pc.b .ln { stroke: color-mix(in srgb, white 72%, black); }
.ch-ghost { position: fixed; z-index: 60; opacity: .95; }

.ch-promo { position: absolute; inset: 0; z-index: 10; display: grid; place-items: center; background: color-mix(in srgb, black 50%, transparent); }
.ch-pick { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; width: 84%; padding: 8px; border: 1px solid var(--line-2); border-radius: var(--radius); background: var(--panel); }
.ch-pp { display: grid; place-items: center; aspect-ratio: 1; padding: 0; border: 1px solid var(--line); border-radius: var(--radius-sm); background: color-mix(in srgb, var(--accent) 30%, var(--panel)); cursor: pointer; }
.ch-pp:focus-visible { outline: 2px solid var(--accent); }
@media (hover: hover) { .ch-pp:hover { background: color-mix(in srgb, var(--accent) 55%, var(--panel)); } }
.ch-pp .ch-pc { width: 100%; height: 100%; }

@media (prefers-reduced-motion: no-preference) {
  .ch-sq.glide .ch-pc { animation: ch-glide 260ms var(--ease-out); }
}
@keyframes ch-glide {
  from { transform: translate(calc(var(--dx) * 111%), calc(var(--dy) * 111%)); }
  to { transform: none; }
}
</style>
