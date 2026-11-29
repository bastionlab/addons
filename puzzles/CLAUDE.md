# Puzzles (a Bastion add-on)

This folder plugs into the Bastion core (`<paths.dashboard>` on the host). Before changing anything, read the
core's rules — they apply here too:
- `../../.claude/rules/design.md` — UI kit, phone-first (Android Chrome / Samsung Internet), copy, propose-and-approve for writes
- `../../.claude/rules/build.md` — add-on layout, `addon.yaml`, config instead of hardcoded IDs/IPs, `dash_sdk`

Layout: `addon.yaml` (manifest), `web/` (Nuxt layer: `app/pages`, `app/components`, `server/api`), `agent/*.py`
(host side through `dash_sdk`), optional `install.sh` (runs once as root on install, e.g. to create its CT).
Test with a scratch build as the core's CLAUDE.md describes; ship with the Publish button on /addons. Its gate
(no hex colours in styles, no hardcoded IPs/tailnet/CT ids, no native confirm/alert, no secrets, ruff + ESLint
clean) runs locally too: `python3 ../.github/check/check.py --id <id> --pr ..` from this folder.

## How this add-on works
- 34 daily games in four groups (Word, Logic, Geography, Quiz), English only. Puzzle content is never stored: it is
  generated in the page from a seed (`fnv1a(game + ':' + day)` into `mulberry32`, `web/app/utils/puzzles/rng.ts`), so
  every device gets the same puzzle for a day and past days are playable. Pure logic lives in
  `web/app/utils/puzzles/` (`words.ts`, `logic.ts`, `geo.ts`, data in `wordlists.ts` / `countries.ts` / ...), one Vue
  component per game in `web/app/components/puzzles/` (`<PuzzlesWordle>` ...).
- Registry: `utils/puzzles/registry.ts` is the one list (id, name, group `kind`, icon, `unit`, optional `hint` one-liner,
  `high: true` when a higher score is better). The server only accepts those ids, the overview ("Today: n of N") and
  the page's component map follow it. A new game: a registry entry, a component named after it (and its entry in
  `comps` in `pages/puzzles.vue`), its generator as a pure function, `puzzles.how.<id>` in `web/i18n/locales/en.json`.
- Game contract: a game gets `day`, keeps its board in `usePuzzleState(game, day, init)` (localStorage per game + day;
  also flags "started" for the overview's In progress pill) and emits `finish` with
  `{ solved, attempts, score, summary?, detail }` (`useFinish`). `summary` = one line for the finish popup. Games render
  no result panel and no how-to of their own: the shell does (below).
- The shell (`pages/puzzles.vue`): sticky header (back, day picker or the Random pill, Result button, Random button, coins chip),
  a collapsible "How to play" from `puzzles.how.<id>` (on PC in the right column, open the first time; on phones above the game,
  folded the first time; state remembered per game), the level seg + the game in the play column, a Stats panel (PC: right column,
  phone: folded under the game), "More games" (PC), the game,
  and `components/puzzles/FinishModal.vue`: the finish popup (centred card, bottom sheet on phones) with title, name +
  date, `summary`, the coin reward (count-up, streak bonus), the balance and Next unplayed / All games / Play again.
  It opens ~600 ms after a first finish (with `fx.confetti()` on a solve), or at once for a day that was played on
  another device; the Result button reopens it.
- Coins (global, server side in `server/utils/puzzles.ts`, tables `wallet` + `ledger` in `puzzles.db`): a new wallet
  has 20. The FIRST solve of a (game, day) pays 10 + 2 x min(streak, 10) for today's puzzle, a flat 10 for archive days,
  failed = 0, replays never pay again (the ledger remembers). A replay never replaces a solved result with a failed
  one nor a better score with a worse one. Hints cost per game (`HINT_COSTS`, default 6): `POST /api/puzzles/hint
  { game, day }` -> `{ ok, coins, cost }` or 402. `GET /api/puzzles` carries `coins`, `hintCosts`, `rewards`.
  Games never compute coins: `usePuzzleCoins()` -> `{ coins, hintCost, buyHint, refresh }` and
  `<PuzzlesHintButton :game :day :disabled label @bought>` (spends, then emits `bought`; the game keeps the revealed
  hint in its saved state so a reload does not charge twice).
- Difficulty levels: a game opts in with `levels: ['easy', 'medium', 'hard']` (a subset, in order) in its registry entry.
  The shell then shows the core `.seg` Easy / Medium / Hard above the game (choice kept per game in localStorage
  `puzzles:level:<id>`, default medium), remounts the game when it changes and hands it the optional prop `level`
  (undefined without levels). The game KEY is `gameKey(id, level)` (registry): `<id>` for medium (old saves and results
  stay valid), `<id>:<level>` for the others. A leveled game must use that key for EVERYTHING: `usePuzzleState(key, ...)`
  (its own save, so a level never loads another's board), `<PuzzlesHintButton :game="key">`, and seed its generator with
  the key too (`rngFor(key, day)`, so every level is a different puzzle). The shell posts results / reads history under
  the key; the server (`parseGameKey` in the registry, no list of its own) accepts `<id>` and `<id>:<easy|hard>` only when
  the game lists that level (`queens:medium` is rejected: medium is `queens`). Done / streak / "Today n of N" count a day
  when ANY level was solved, the card pill says "Solved - Hard" for the best level, the stats panel is the current level's.
  To add levels to a game: add `levels` to its registry entry, take `level?: string` in the component, build `key`, make
  size / difficulty a function of the level, drop old saves by bumping its `VER` when the board shape changes, put the
  level in `detail` if useful. Example: `Queens.vue` + `queens.ts` (size by level), `Sudoku.vue` (givens by level).
  Keep MEDIUM's puzzle, state shape and VER unchanged when its size does not change (old saves stay valid); a size-parameterised
  logic helper takes `n` with the medium size as default. Levels so far: takuzu 6/8/10, lights-out 4/5/6, sliding 3x3/4x4/4x4-harder,
  mastermind 4p5c10t / 5p6c8t / 5p8c10t, memory 4x3 / 5x4 / 6x5 (all in logic.ts specs: `tzSpec`, `loSize`, `slSpec`, `mmSpec`, `memSpec`).
  New UI strings: `puzzles.levels.*`, `puzzles.pill.solvedLevel`. Check uniqueness / solvability of every level in node.
- Effects: `utils/puzzles/fx.ts` (`confetti`, `burst`, `shake`, `pulse`, `flash`): short Web Animations on throw-away DOM
  nodes, theme colours from CSS variables, no-ops with prefers-reduced-motion.
- Results: `/var/lib/dash/puzzles.db` (`NOTES_DIR`) in the dashboard CT; API `/api/puzzles`, `/result`, `/hint`, `/history`.
- Crosswords (`Crossword.vue` = shared board, `CrosswordMini.vue` = 5x5 wrapper; `crosswordGen.ts` generator, `crosswordPlay.ts` lock/judge rules,
  `crossword.ts` patterns + banks `crosswordBank*.ts`): a word is judged the moment it is full, right = locks (derived from the letters, nothing extra
  saved besides `sig`, a hash of the grid: a save for another grid, e.g. after the bank grew, starts over), wrong = shakes and is cleared after 500 ms; hints
  reveal + lock. 7x7 `crossword` has levels (patterns per level in `CW_PATTERNS7`, fewer blocks = longer words, limited by what the bank can fill; shapes are deliberately irregular (stepped corners, notches, missing corner; symmetry optional), 12+ per size; check
  every pattern with `patternProblem` and generation time/failures over many days in node after changing a bank or a pattern).
- Word Wheel (game id `word-trail`; `WordTrail.vue`, `utils/puzzles/trail.ts`; levels = wheel of 5 / 6 / 7 letters, field limit 6 / 7 / 8 squares, 5-8 / 8-12 / 10-16 slots): a wheel word is picked from the crossword banks, the field is grown from it (own placer, crossing bank words buildable from the wheel multiset, no stray runs), every other accepted word of 3+ letters buildable from the wheel (`wordlists.ts` + bank) is a bonus word (counted, no coins/solve effect). Drag a line through the letters (any order, once each), tap + Enter or type; shuffle = centre button; hint reveals one field letter. Save VER 2. Check in node over many days + seeds that every answer is buildable (`canSpell`), no stray runs, and the time per puzzle after changing the banks.
- Word Search (`WordSearch.vue`, `utils/puzzles/wordsearch.ts`, themes in `wordsearchData.ts`; levels 10x10 / 12x12 / 14x14, 8 / 12 / 16 words, directions right+down / + diagonals / all 8): the day picks a theme (title row), words are placed with crossings, filler follows English letter frequency and is re-rolled until no list word occurs anywhere but at its placement (8 directions). Pointer drag snaps to 8 directions (`wsSnap`), capsule over the letters; keyboard arrows + Space/Enter. Check in node over many days + seeds after changing the data.
- Chess puzzles (`Chess.vue`, rules in `utils/puzzles/chess.ts` (own legal-move generator, perft-tested), pieces drawn in `chessPieces.ts`; levels = Lichess rating
  800-1300 / 1300-1800 / 1800-2300): the data (3000 puzzles, CC0 Lichess database, ~330 KB) is `server/utils/chessData.ts` and never reaches the client; the
  page asks `GET /api/puzzles/chess?level=&day=` for the day's 3 puzzles (`rngFor('chess:<level>', day)`). Lichess semantics: `moves[0]` is the opponent's move,
  then player / reply alternate; any mate counts. A wrong move = a mistake (score), shown 0.8 s and taken back. Rebuild the data with a one-off script over
  `lichess_db_puzzle.csv.zst` (Popularity >= 85, NbPlays >= 500, RatingDeviation <= 90, 4-9 moves, ~1000 per level).

## Game frame (the layout every game uses)
Phone: one column (How to play row, level seg, game, Stats). From 1140px: play column `--pz-w` wide on the left, a 300px side column
(How to play, Stats, More games) on the right. The shell sets the play column width from the registry entry; the level seg, the
stats bar, the board and the tools all sit in it, so they share one width and left edge. A game renders ONLY its content into:
```vue
<PuzzlesStage :stats="[{ label: $t('..'), value: n }, { label, value, tone: 'ok|warn|bad' }]" :msg="note" tone="warn">
  <template #actions><PuzzlesHintButton :game="key" :day="day" :disabled="..." @bought="hint" /></template>   <!-- bar, right -->
  <div class="my-board" style="width:100%">...</div>                                                         <!-- default slot = board -->
  <template #tools>
    <PuzzlesTool icon="undo-2" :label="$t('puzzles.queens.undo')" :on="toggleState" :disabled="..." @click="..." />
  </template>
</PuzzlesStage>
```
- `PuzzlesStage` (`components/puzzles/Stage.vue`): `.pzs` column, width 100% of the play column. Props `stats` (label over value, tabular
  numbers, 48px bar, all games the same), `msg` (the feedback line: pass `''` to reserve the fixed 22px line, leave it undefined for
  none; `tone` ok/warn/bad; never use margins that move the board when it fills), slots `actions`, default (board: `.pzs-board` is a
  centred flex column, so give a square board `width: 100%` or the helper class `.pz-sq` = `width:100%; aspect-ratio:1`; a board that is
  not square just sizes itself), `tools`. Do not wrap it in a Panel/card; nothing around the stage may add its own max-width.
- `PuzzlesTool` (`Tool.vue`): props `icon` (core icon name), `label`, `on` (toggle; sets aria-pressed), `disabled`; plain `@click`. It is
  a core `.btn.sm.ghost` with a visible border and `--text` colour, 40px (44px on touch), disabled = 50% opacity. `PuzzlesHintButton`
  has the same look. Tools wrap centred (3 fit at 380px). Icons: only names in `components/icon-paths.ts` (no shuffle / eraser yet).
- Width: registry `GameMeta.max` (px, default 560) = the play column's width; `fit: true` additionally caps it at `100dvh - 330px
  - tabbar` on screens >= 641px (override `--pz-chrome` on `.pz-game` if a game has taller chrome), so a board never needs page scroll
  on PC (Queens: 560 at 900px high, 350 at 680). Text games (quizzes, wordle with keyboard) leave `fit` off. Put a game's `max` /
  `fit` in its registry entry; no per-game max-width inside the game component.
- Palette for region / category games: `--pz-c1 .. --pz-c12` (solid, oklch L .76 C .15, hues spread so neighbours differ),
  `--pz-cN-soft` (same hue mixed 62% into the skin's `--panel`: a calm fill under `--text`, readable in dark AND light skins) and
  `--pz-ink` (dark text for use ON a solid `--pz-cN`). Defined on `.pz`, so any game component can use them. Queens uses
  `color-mix(in oklab, var(--pz-cN) 62%, var(--panel))`. No hex colours; no per-game palettes.
- Wrong-answer / hint / clash feedback goes to `msg`; effects (`fx.ts`) stay as they are. Animations only in
  `prefers-reduced-motion: no-preference`. Example: `Queens.vue` (the only game converted so far; the rest still render their own
  `.pz-stack` and keep working inside the play column, 560px wide).
- Screenshots while building: `/root/pz-harness/README.md` (`pzshot`: phone 380x800 touch + PC 1280x900, any skin, click/type steps).

## Random mode
`/puzzles?g=<id>&r=<seed>` (seed = base36, `randomSeed()` in the registry). The game still gets `day`, which is `r-<seed>`
(`randomDay(seed)`); the game seeds its generator with it as before (`rngFor(key, day)`) and nothing else changes. A game must NOT
parse `day` as a date: use `isRandomDay(day)`, `dayLabel(day)` (share text), `daySeedNumber(day)` (a stable int) from
`utils/puzzles/registry.ts`. Already handled: `math24Level` (random = medium), `quiz.dayIndex`, `shareHead`. A weekday-based
difficulty must pick medium for a random day. Levels apply as usual (`<id>:<level>` key, same level seg).
Shell behaviour: no POST to `/result`, no coins, no streak, no history; the day picker is replaced by a "Random / Back to today"
pill; hints are free (`usePuzzleCoins().buyHint` and `<PuzzlesHintButton>` skip the server for random days); the finish popup shows
Another random / Back to today / All games / Play again; the board save is `puzzles:<key>:r-<seed>` (usePuzzleState) and only the
20 most recent seeds are kept (`puzzles:rand:seeds`, older saves are removed); `puzzles:rand:stats` = per game played / solved,
shown in the Stats panel. Entry points: the header Random button, the finish popup, and "Random game" on the overview (random
game + random seed). The `restore` flag / `mountedAt` logic in `onFinish` is unchanged (random boards reloaded as finished do not
reopen the popup).
