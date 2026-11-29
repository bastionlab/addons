<script setup lang="ts">
useHead({ title: 'Study · Bastion' })
/**
 * Study: the owner's ISIS (TU Berlin Moodle) courses, synced by the agent. Header = semester + sync state, Overview =
 * next deadlines + course cards, one tab per course of the chosen semester (?s=<course id>), Setup = login, semester,
 * pin/hide. Each course's "teacher" is a normal chat in the Chat add-on carrying ctx "study:<id>" (made on first use by
 * /api/study/teacher).
 */
const { t, locale } = useI18n()
const { toast } = useToast()

interface Status { configured: boolean, logged_in: boolean, syncing: boolean, last_sync: number | null, last_error: string | null, courses: number }
interface Due { name: string, due: number | string }
interface Course {
  id: string, name: string, short: string, url: string, hidden: boolean, pinned: boolean, active: boolean, semester: string | null,
  semester_label: string | null, display: string, short_display: string, files: number, new?: number, synced?: number | null, next_due: Due | null,
  open_assignments?: number,
}
interface Sem { key: string, label: string, count: number }
interface Item { id: string, name: string, kind: string, path?: string, url?: string, mtime?: number, size?: number, description?: string }
interface Assignment {
  id: number, cmid: number, name: string, intro: string, due: number, cutoff: number, opens: number, status: 'new' | 'draft' | 'submitted' | 'graded',
  submitted_at: number, files: string[], grading_status: string, grade: number | null, grade_max: number | null, feedback: string, graded_at?: number,
  url: string, attachments: { name: string, path: string, size: number }[],
}
interface Quiz { id: number, name: string, opens: number, closes: number, attempts: number, best: number | null, grade_max: number | null, url: string }
interface GradeRow { name: string, grade: string, range: string, percent: number | null, feedback: string, total?: boolean }
interface PageDoc { id: string, name: string, text: string, url: string }
interface Deadline { course_id?: string, course?: string, id?: string, name: string, due: number | string, kind?: string, status?: string, url?: string }
interface Detail {
  course: { id: string, name: string, display?: string, short?: string, url?: string, semester_label?: string | null, synced?: number | null },
  sections: { name: string, summary?: string, items: Item[] }[], deadlines: Deadline[], announcements: { subject: string, at: number | string, text: string }[],
  assignments?: Assignment[], quizzes?: Quiz[], grades?: GradeRow[], pages?: PageDoc[],
  counts?: { items: number, files: number, assignments: number, quizzes: number, grades: number, pages: number, announcements: number, deadlines: number, kinds: Record<string, number> },
}

const status = ref<Status | null>(null)
const courses = ref<Course[] | null>(null)
const semesters = ref<Sem[]>([])
const current = ref('')
const selected = ref('')
const setting = ref('auto')
const deadlines = ref<Deadline[] | null>(null)
const error = ref('')
const why = (e: any) => e?.data?.statusMessage || e?.statusMessage || e?.message || 'failed'

async function load() {
  try {
    const [s, c, d] = await Promise.all([
      $fetch<Status>('/api/study/status'),
      $fetch<{ courses: Course[], semesters: Sem[], current: string, selected: string, setting?: string }>('/api/study/courses').catch(() => null),
      $fetch<{ deadlines: Deadline[] }>('/api/study/deadlines').catch(() => ({ deadlines: [] as Deadline[] })),
    ])
    status.value = s; deadlines.value = d.deadlines ?? []; error.value = ''
    courses.value = c?.courses ?? []
    semesters.value = c?.semesters ?? []; current.value = c?.current ?? ''; selected.value = c?.selected ?? ''; setting.value = c?.setting ?? 'auto'
  } catch (e: any) { error.value = why(e) }
}
usePoll(load, 30_000)
// while a sync runs, look every few seconds so the result shows up on its own
let fast: any
watch(() => status.value?.syncing, (on) => {
  clearInterval(fast)
  if (on) fast = setInterval(load, 4000)
}, { immediate: true })
onUnmounted(() => clearInterval(fast))

const visible = computed(() => (courses.value ?? []).filter(c => !c.hidden && c.active))
const tab = usePageTab('overview')
const tabs = computed(() => [
  { key: 'overview', label: t('study.tabs.overview') },
  ...visible.value.map(c => ({ key: String(c.id), label: c.short_display || c.display || c.name })),
  { key: 'setup', label: t('study.tabs.setup') },
])
const course = computed(() => visible.value.find(c => String(c.id) === tab.value) ?? null)

// times: the agent sends epoch seconds (a string or milliseconds also work)
const ms = (v: number | string | null | undefined) => {
  if (v == null || v === '') return NaN
  const n = typeof v === 'number' ? v : /^\d+(\.\d+)?$/.test(v) ? Number(v) : Date.parse(v) / 1000
  return n > 1e12 ? n : n * 1000
}
const day = (v: number | string) => { const x = ms(v); return Number.isNaN(x) ? '' : new Date(x).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }
const dateOnly = (v: number | string) => { const x = ms(v); return Number.isNaN(x) ? '' : new Date(x).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: '2-digit' }) }
const now = ref(Date.now())
const tick = setInterval(() => { now.value = Date.now() }, 30_000)
onUnmounted(() => clearInterval(tick))
/** "in 2 days" / "3 hours ago" in the UI language */
function relTime(x: number) {
  const rtf = new Intl.RelativeTimeFormat(locale.value, { numeric: 'auto' })
  const s = (x - now.value) / 1000
  const a = Math.abs(s)
  if (a < 3600) return rtf.format(Math.round(s / 60), 'minute')
  if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour')
  return rtf.format(Math.round(s / 86400), 'day')
}
const rel = (v: number | string) => { const x = ms(v); return Number.isNaN(x) ? '' : relTime(x) }
const soon = (d: Deadline) => { const x = ms(d.due); return x - now.value < 86400_000 && x >= now.value }
const over = (d: Deadline) => ms(d.due) < now.value
const syncedAgo = (ts: number) => relTime(ts * 1000)

const upcoming = computed(() => (deadlines.value ?? []).filter(d => !Number.isNaN(ms(d.due))).sort((a, b) => ms(a.due) - ms(b.due)).slice(0, 40))
const groups = computed(() => {
  const end = new Date(now.value); end.setHours(23, 59, 59, 999)
  const week = now.value + 7 * 86400_000
  const g = [{ k: 'today', items: [] as Deadline[] }, { k: 'week', items: [] as Deadline[] }, { k: 'later', items: [] as Deadline[] }]
  for (const d of upcoming.value) {
    const x = ms(d.due)
    g[x <= end.getTime() ? 0 : x <= week ? 1 : 2]!.items.push(d)
  }
  return g.filter(x => x.items.length).map(x => ({ ...x, label: t(`study.group.${x.k}`) }))
})
const syncLine = computed(() => {
  const s = status.value
  if (!s) return ''
  if (s.syncing) return t('study.sync.running')
  return s.last_sync ? t('study.sync.last', { when: syncedAgo(s.last_sync) }) : t('study.sync.never')
})

const syncBusy = ref(false)
async function sync() {
  syncBusy.value = true
  try { await $fetch('/api/study/sync', { method: 'POST' }); if (status.value) status.value.syncing = true; setTimeout(load, 1200) } catch (e: any) { toast(why(e), { tone: 'bad' }) } finally { syncBusy.value = false }
}

// --- semester: the add-on setting; the current term is stored as "auto" so it keeps following the calendar
const semOptions = computed(() => {
  const list = semesters.value.map(s => ({ value: s.key, label: s.key === current.value ? `${s.label} (${t('study.semester.current')})` : s.label }))
  return [...list, { value: 'all', label: t('study.semester.all') }]
})
const semBusy = ref(false)
async function setSemester(v: string) {
  if (v === selected.value || semBusy.value) return
  semBusy.value = true
  try {
    await $fetch('/api/study/semester', { method: 'POST', body: { semester: v === current.value ? 'auto' : v } })
    selected.value = v
    await load()
  } catch (e: any) { toast(why(e), { tone: 'bad' }); await load() } finally { semBusy.value = false }
}
const onSem = (e: Event) => setSemester((e.target as HTMLSelectElement).value)

// --- teacher chat
const opening = ref('')
async function teacher(c: Course | null, draft = '') {
  if (!c || opening.value) return
  opening.value = `${c.id}:${draft || 'chat'}`
  try {
    const r = await $fetch<{ id: string }>('/api/study/teacher', { method: 'POST', body: { course: c.id } })
    await navigateTo({ path: '/chat', query: { c: r.id, ...(draft ? { draft } : {}) } })
  } catch (e: any) { toast(t('study.teacherFailed', { why: why(e) }), { tone: 'bad' }) } finally { opening.value = '' }
}
const quick = computed(() => ['explain', 'assignment', 'quiz', 'summary'].map(k => ({ k, label: t(`study.quick.${k}`), text: t(`study.quick.${k}Text`) })))

// --- course tab
const detail = ref<Detail | null>(null)
const detailErr = ref('')
let seq = 0
async function loadCourse() {
  const id = course.value?.id
  if (!id) return
  const mine = ++seq
  try {
    const r = await $fetch<Detail>('/api/study/course', { query: { id } })
    if (mine === seq) { detail.value = r; detailErr.value = '' }
  } catch (e: any) { if (mine === seq) detailErr.value = why(e) }
}
watch(() => status.value?.last_sync, loadCourse)

const fileHref = (c: string, p: string) => `/api/study/file?course=${encodeURIComponent(c)}&path=${encodeURIComponent(p)}`
const q = ref('')
const closed = ref<Record<number, boolean>>({})
const secs = computed(() => {
  const needle = q.value.trim().toLowerCase()
  return (detail.value?.sections ?? []).map((s, i) => ({ i, pos: 0, name: s.name, summary: s.summary ?? '', total: s.items.length, items: needle ? s.items.filter(it => it.name.toLowerCase().includes(needle)) : s.items }))
    .filter(s => s.items.length).map((s, pos) => ({ ...s, pos }))
})
// the first two sections start open, the rest folded
const isOpen = (i: number, pos: number) => q.value.trim() ? true : closed.value[i] === undefined ? pos < 2 : !closed.value[i]
const toggleSec = (i: number, pos: number) => { closed.value = { ...closed.value, [i]: isOpen(i, pos) } }
const fileCount = computed(() => (detail.value?.sections ?? []).reduce((n, s) => n + s.items.length, 0))
function icon(it: Item) {
  const ext = (it.path || it.name).split('.').pop()?.toLowerCase() ?? ''
  if (!it.path) {
    const byKind: Record<string, string> = { forum: 'message-square', videoservice: 'play', url: 'link', folder: 'folder', quiz: 'list-checks', questionnaire: 'list-checks', feedback: 'list-checks', choice: 'list-checks', assign: 'file-text' }
    return byKind[it.kind] ?? (it.url ? 'external-link' : 'file-text')
  }
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(ext)) return 'image'
  if (['zip', 'tar', 'gz', '7z', 'rar'].includes(ext)) return 'package'
  return 'file-text'
}
const bytes = (n?: number) => !n ? '' : n < 1024 ? `${n} B` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`
const annOpen = ref<Record<number, boolean>>({})
const dueLine = (d: Deadline) => over(d) ? t('study.overdue') : rel(d.due)

// --- course views: ?v= (Materials | Assignments | Grades | Announcements | Info)
const view = usePageTab('materials', 'v')
const views = computed(() => {
  const d = detail.value
  const n: Record<string, number> = { materials: fileCount.value, assignments: d?.assignments?.length ?? 0, grades: d?.grades?.length ?? 0, announcements: d?.announcements?.length ?? 0 }
  return ['materials', 'assignments', 'grades', 'announcements', 'info'].map(k => ({ k, label: t(`study.view.${k}`), n: n[k] ?? 0 }))
})
const sumOpen = ref<Record<number, boolean>>({})
const pageOpen = ref<Record<string, boolean>>({})
const asgOpen = ref<Record<number, boolean>>({})
const pagesById = computed(() => new Map((detail.value?.pages ?? []).map(p => [String(p.id), p])))
const KINDS = ['page', 'url', 'forum', 'quiz', 'assign', 'folder', 'resource', 'feedback', 'questionnaire', 'videoservice', 'label', 'book', 'choice', 'glossary', 'wiki', 'lti', 'workshop', 'data', 'scorm']
const kindLabel = (k: string) => KINDS.includes(k) ? t(`study.kind.${k}`) : k ? k.charAt(0).toUpperCase() + k.slice(1) : ''
const sumLong = (s?: string) => (s ?? '').length > 140 || (s ?? '').split('\n').length > 3
const sec0 = (v: number | null | undefined) => !!v && v > 0
const fmtNum = (n: number | null | undefined) => n == null ? '' : Number.isInteger(n) ? String(n) : n.toFixed(1)

const OPEN = ['new', 'draft']
const isOpenA = (a: Assignment) => OPEN.includes(a.status)
const isLate = (a: Assignment) => isOpenA(a) && sec0(a.due) && a.due * 1000 < now.value
const assignments = computed(() => [...(detail.value?.assignments ?? [])].sort((a, b) => {
  const oa = isOpenA(a), ob = isOpenA(b)
  if (oa !== ob) return oa ? -1 : 1
  if (oa) return (a.due || Infinity) - (b.due || Infinity)
  return (b.due || 0) - (a.due || 0)
}))
const statusKey = (a: Assignment) => a.status === 'new' ? 'notSubmitted' : a.status
const statusTone = (a: Assignment) => isLate(a) ? 'bad' : a.status === 'graded' ? 'ok' : a.status === 'submitted' ? 'accent' : a.status === 'draft' ? 'warn' : ''
const gradeText = (a: Assignment) => a.grade == null ? '' : `${fmtNum(a.grade)}${a.grade_max ? ` / ${fmtNum(a.grade_max)}` : ''}`
const dueText = (a: Assignment) => sec0(a.due) ? `${isLate(a) ? t('study.overdue') : rel(a.due)} · ${day(a.due)}` : t('study.assign.noDue')
const quizzes = computed(() => detail.value?.quizzes ?? [])
const otherDeadlines = computed(() => {
  const names = new Set([...(detail.value?.assignments ?? []).map(a => a.name), ...quizzes.value.map(x => x.name)])
  return (detail.value?.deadlines ?? []).filter(d => !names.has(d.name) && ms(d.due) >= now.value - 86400_000)
})
const openCount = computed(() => assignments.value.filter(a => isOpenA(a) && (!sec0(a.due) || a.due * 1000 >= now.value)).length)
const quizWhen = (x: Quiz) => x.closes ? (x.closes * 1000 < now.value ? t('study.quiz.closed') : t('study.quiz.closes', { when: day(x.closes) })) : x.opens && x.opens * 1000 > now.value ? t('study.quiz.opens', { when: day(x.opens) }) : t('study.quiz.noClose')
const gradeRows = computed(() => [...(detail.value?.grades ?? [])].sort((a, b) => Number(!!b.total) - Number(!!a.total)))
const bar = (p: number | null) => `${Math.max(0, Math.min(100, p ?? 0))}%`

// --- setup
const testing = ref(false)
const test = ref<{ ok: boolean, text: string } | null>(null)
async function testLogin() {
  testing.value = true; test.value = null
  try {
    const r = await $fetch<{ ok: boolean, error?: string, user?: string }>('/api/study/test-login', { method: 'POST', body: {} })
    test.value = r.ok ? { ok: true, text: t('study.setup.testOk', { user: r.user ? ` (${r.user})` : '' }) } : { ok: false, text: t('study.setup.testFail', { why: r.error || '?' }) }
    if (r.ok) load()
  } catch (e: any) { test.value = { ok: false, text: t('study.setup.testFail', { why: why(e) }) } } finally { testing.value = false }
}
const busy = ref('')
async function setHidden(c: Course, hidden: boolean) {
  busy.value = `h${c.id}`
  try { await $fetch('/api/study/course-hide', { method: 'POST', body: { id: c.id, hidden } }); c.hidden = hidden } catch (e: any) { toast(why(e), { tone: 'bad' }) } finally { busy.value = '' }
}
async function setPinned(c: Course, pinned: boolean) {
  busy.value = `p${c.id}`
  try { await $fetch('/api/study/course-pin', { method: 'POST', body: { id: c.id, pinned } }); c.pinned = pinned; await load() } catch (e: any) { toast(why(e), { tone: 'bad' }) } finally { busy.value = '' }
}
const bySemester = computed(() => {
  const m = new Map<string, Course[]>()
  for (const c of courses.value ?? []) {
    const k = c.semester ?? ''
    m.set(k, [...(m.get(k) ?? []), c])
  }
  const order = [...semesters.value.map(s => s.key), '']
  return [...m.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
    .map(([k, list]) => ({ key: k, label: semesters.value.find(s => s.key === k)?.label ?? t('study.setup.noSemester'), list }))
})
// reset per-course state and load it; declared last because the immediate run touches refs defined above
watch(() => course.value?.id, () => { detail.value = null; detailErr.value = ''; q.value = ''; closed.value = {}; sumOpen.value = {}; pageOpen.value = {}; asgOpen.value = {}; annOpen.value = {}; loadCourse() }, { immediate: true })
</script>

<template>
  <div class="st">
    <header class="st-head">
      <h1 class="st-ttl">{{ t('study.title') }}</h1>
      <label v-if="courses" class="st-sem">
        <span class="st-sr">{{ t('study.semester.pick') }}</span>
        <select :value="selected" :disabled="semBusy" :aria-label="t('study.semester.pick')" @change="onSem">
          <option v-for="o in semOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
      </label>
      <div v-if="status?.configured" class="st-sync">
        <span v-if="status.syncing" class="spinner" />
        <span v-if="status.last_error && !status.syncing" class="st-bad small st-line">{{ t('study.sync.failed', { why: status.last_error }) }}</span>
        <span v-else class="muted small st-line">{{ syncLine }}</span>
        <button v-if="status.last_error && !status.syncing" type="button" class="lnk small" :disabled="syncBusy" @click="sync">{{ t('study.sync.retry') }}</button>
        <button type="button" class="btn icon" :disabled="syncBusy || status.syncing" :aria-label="t('study.sync.now')" :title="t('study.sync.now')" @click="sync">
          <Icon name="refresh-cw" :size="16" />
        </button>
      </div>
    </header>

    <PageTabs v-model="tab" :tabs="tabs" />

    <p v-if="error" class="errbox">
      {{ t('study.unavailable', { why: error }) }} <button type="button" class="lnk" @click="load">{{ t('study.retry') }}</button>
    </p>

    <!-- Overview -->
    <template v-else-if="tab === 'overview' || (tab !== 'setup' && courses && !course)">
      <template v-if="!status">
        <Skeleton kind="rows" :n="4" />
        <Skeleton kind="cards" :n="3" />
      </template>
      <div v-else-if="!status.configured" class="empty-state">
        <p><b>{{ t('study.notSetUp') }}</b></p>
        <p class="small">{{ t('study.notSetUpHint') }}</p>
        <button type="button" class="btn primary" @click="tab = 'setup'">{{ t('study.toSetup') }}</button>
      </div>
      <template v-else>
        <p v-if="!status.logged_in && !status.last_error" class="errbox small">{{ t('study.sync.notLoggedIn') }} <button type="button" class="lnk" @click="tab = 'setup'">{{ t('study.tabs.setup') }}</button></p>

        <section class="st-block">
          <h2 class="st-h">{{ t('study.deadlines') }}</h2>
          <div class="st-box">
            <p v-if="!deadlines" class="muted small st-pad">...</p>
            <p v-else-if="!groups.length" class="muted small st-pad">{{ t('study.noDeadlines') }}</p>
            <template v-else>
              <div v-for="g in groups" :key="g.k" class="st-grp">
                <div class="st-gl">{{ g.label }}</div>
                <ul class="st-list">
                  <li v-for="(d, i) in g.items" :key="i" class="st-li">
                    <div class="st-main">
                      <div class="st-nm st-one">{{ d.name }}</div>
                      <div class="small muted st-one">{{ d.course }}</div>
                    </div>
                    <div class="small st-when" :class="{ bad: soon(d) && d.status !== 'submitted', dim: d.status === 'submitted' }" :title="day(d.due)">
                      {{ d.status === 'submitted' ? t('study.submitted') : dueLine(d) }}
                    </div>
                  </li>
                </ul>
              </div>
            </template>
          </div>
        </section>

        <section class="st-block">
          <h2 class="st-h">{{ t('study.courses') }}</h2>
          <Skeleton v-if="!courses" kind="cards" :n="3" />
          <div v-else-if="!visible.length" class="empty-state small">
            <p><b>{{ t('study.noCourses') }}</b></p>
            <p>{{ t('study.noCoursesHint') }}</p>
          </div>
          <div v-else class="st-cards">
            <article v-for="c in visible" :key="c.id" class="st-card" tabindex="0" role="link" @click="tab = String(c.id)" @keydown.enter.self="tab = String(c.id)">
              <h3 class="st-cname">{{ c.display || c.name }}</h3>
              <div class="small muted st-next">{{ c.next_due ? t('study.nextDue', { name: c.next_due.name, when: rel(c.next_due.due) }) : t('study.nothingDue') }}</div>
              <div class="st-cfoot">
                <div class="st-meta small muted">
                  <span v-if="c.open_assignments" class="pill warn">{{ t('study.openAssignments', c.open_assignments) }}</span>
                  <span>{{ t('study.files', c.files) }}</span>
                  <span v-if="c.new" class="pill accent">{{ t('study.new', { n: c.new }) }}</span>
                </div>
                <button type="button" class="btn sm" :disabled="!!opening" @click.stop="teacher(c)">{{ opening === `${c.id}:chat` ? t('study.opening') : t('study.teacher') }}</button>
              </div>
            </article>
          </div>
        </section>
      </template>
    </template>

    <!-- Setup -->
    <template v-else-if="tab === 'setup'">
      <Panel :title="t('study.setup.status')">
        <p class="small" :class="status?.logged_in ? 'st-ok' : 'muted'">
          {{ !status ? '...' : !status.configured ? t('study.setup.statusNone') : status.logged_in ? t('study.setup.statusOk') : t('study.setup.statusNo') }}
        </p>
        <p class="small muted">{{ t('study.setup.loginHint') }}</p>
        <div class="st-bar">
          <NuxtLink to="/settings?s=addons#study" class="btn">{{ t('study.setup.openSettings') }}</NuxtLink>
          <button type="button" class="btn" :disabled="testing" @click="testLogin">{{ testing ? t('study.setup.testing') : t('study.setup.test') }}</button>
        </div>
        <p v-if="test" class="small" :class="test.ok ? 'st-ok' : 'errbox'">{{ test.text }}</p>
      </Panel>

      <Panel :title="t('study.setup.semesterTitle')">
        <p class="small muted">{{ t('study.setup.semesterHint') }}</p>
        <div class="st-bar">
          <select :value="selected" :disabled="semBusy || !courses" :aria-label="t('study.semester.pick')" @change="onSem">
            <option v-for="o in semOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
          </select>
          <span v-if="setting === 'auto'" class="small muted">{{ t('study.setup.auto', { sem: semesters.find(s => s.key === current)?.label ?? current }) }}</span>
        </div>
      </Panel>

      <Panel :title="t('study.setup.hideTitle')">
        <p class="small muted">{{ t('study.setup.coursesHint') }}</p>
        <Skeleton v-if="!courses" kind="rows" :n="4" />
        <p v-else-if="!courses.length" class="muted small">{{ t('study.noCoursesAtAll') }}</p>
        <div v-for="g in bySemester" v-else :key="g.key" class="st-grp">
          <div class="st-gl">{{ g.label }} <span class="st-faint">{{ t('study.setup.count', g.list.length) }}</span></div>
          <ul class="st-list">
            <li v-for="c in g.list" :key="c.id" class="st-li">
              <div class="st-main" :class="{ dim: c.hidden || !c.active }">
                <div class="st-nm">{{ c.display || c.name }}</div>
                <div class="small muted">
                  {{ c.short_display }}
                  <template v-if="c.pinned"> · {{ t('study.setup.pinned') }}</template>
                  <template v-if="c.hidden"> · {{ t('study.setup.hidden') }}</template>
                  <template v-else-if="!c.active"> · {{ t('study.setup.notSynced') }}</template>
                </div>
              </div>
              <button type="button" class="btn sm" :class="{ on: c.pinned }" :disabled="busy === `p${c.id}`" @click="setPinned(c, !c.pinned)">{{ c.pinned ? t('study.setup.unpin') : t('study.setup.pin') }}</button>
              <button type="button" class="btn sm" :disabled="busy === `h${c.id}`" @click="setHidden(c, !c.hidden)">{{ c.hidden ? t('study.setup.show') : t('study.setup.hide') }}</button>
            </li>
          </ul>
        </div>
      </Panel>
    </template>

    <!-- one course -->
    <template v-else-if="course">
      <section class="st-chead">
        <div class="st-ctop">
          <div class="st-main">
            <h2 class="st-ct">{{ course.display || course.name }}</h2>
            <div class="small muted st-cmeta">
              <span v-if="course.semester_label">{{ course.semester_label }}</span>
              <a v-if="course.url" :href="course.url" target="_blank" rel="noopener" class="lnk">{{ t('study.openIsis') }}</a>
              <span v-if="course.synced">{{ t('study.sync.last', { when: syncedAgo(course.synced) }) }}</span>
            </div>
          </div>
          <button type="button" class="btn primary" :disabled="!!opening" @click="teacher(course)">{{ opening === `${course.id}:chat` ? t('study.opening') : t('study.teacher') }}</button>
        </div>
        <div class="st-quick">
          <button v-for="x in quick" :key="x.k" type="button" class="st-q" :disabled="!!opening" @click="teacher(course, x.text)">{{ x.label }}</button>
        </div>
      </section>

      <div class="st-views" role="tablist" :aria-label="t('study.course.views')">
        <button v-for="v in views" :key="v.k" type="button" role="tab" :class="{ on: view === v.k }" :aria-selected="view === v.k" @click="view = v.k">
          {{ v.label }}<span v-if="v.n" class="st-vn">{{ v.n }}</span>
        </button>
      </div>

      <p v-if="detailErr" class="errbox">{{ t('study.course.loadFailed', { why: detailErr }) }} <button type="button" class="lnk" @click="loadCourse">{{ t('study.retry') }}</button></p>
      <Skeleton v-else-if="!detail" kind="rows" :n="5" />

      <!-- Assignments -->
      <template v-else-if="view === 'assignments'">
        <div class="st-box">
          <p v-if="!assignments.length" class="muted small st-pad">{{ t('study.assign.none') }}</p>
          <ul v-else class="st-list">
            <li v-for="a in assignments" :key="a.id" class="st-li st-asg">
              <button type="button" class="st-ahead" :aria-expanded="!!asgOpen[a.id]" @click="asgOpen = { ...asgOpen, [a.id]: !asgOpen[a.id] }">
                <Icon name="chevron-right" :size="15" class="st-chev" :class="{ open: asgOpen[a.id] }" />
                <span class="st-main">
                  <span class="st-nm st-two">{{ a.name }}</span>
                  <span class="small st-due" :class="{ bad: isLate(a) }">{{ dueText(a) }}</span>
                </span>
                <span v-if="a.grade != null" class="num small st-nw">{{ gradeText(a) }}</span>
                <span class="pill" :class="statusTone(a)">{{ isLate(a) ? t('study.assign.overdueP') : t(`study.assign.${statusKey(a)}`) }}</span>
              </button>
              <div v-if="asgOpen[a.id]" class="st-abody">
                <p v-if="a.intro" class="small st-txt">{{ a.intro }}</p>
                <div class="small muted st-dates">
                  <span v-if="sec0(a.opens)">{{ t('study.assign.opens', { when: day(a.opens) }) }}</span>
                  <span v-if="sec0(a.cutoff)">{{ t('study.assign.cutoff', { when: day(a.cutoff) }) }}</span>
                  <span v-if="sec0(a.submitted_at)">{{ t('study.assign.submittedAt', { when: day(a.submitted_at) }) }}</span>
                </div>
                <div v-if="a.attachments?.length" class="st-lbl">
                  <div class="st-gl">{{ t('study.assign.attachments') }}</div>
                  <a v-for="f in a.attachments" :key="f.path" :href="fileHref(course.id, f.path)" target="_blank" rel="noopener" class="st-att small">
                    <Icon name="file-text" :size="15" /><span class="st-main st-one">{{ f.name }}</span><span class="muted st-nw">{{ bytes(f.size) }}</span>
                  </a>
                </div>
                <div v-if="a.files?.length" class="st-lbl">
                  <div class="st-gl">{{ t('study.assign.mine') }}</div>
                  <div v-for="f in a.files" :key="f" class="small st-wrap">{{ f }}</div>
                </div>
                <div v-if="a.feedback || a.grade != null" class="st-lbl">
                  <div class="st-gl">{{ t('study.assign.feedback') }}<span v-if="a.grade != null" class="st-faint">{{ gradeText(a) }}</span></div>
                  <p v-if="a.feedback" class="small st-txt">{{ a.feedback }}</p>
                </div>
                <div class="st-bar">
                  <a v-if="a.url" :href="a.url" target="_blank" rel="noopener" class="btn sm">{{ t('study.assign.submit') }}</a>
                  <button type="button" class="btn sm primary" :disabled="!!opening" @click="teacher(course, t('study.assign.helpText', { name: a.name }))">{{ t('study.assign.help') }}</button>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <section v-if="quizzes.length" class="st-block">
          <h2 class="st-h">{{ t('study.quiz.title') }}</h2>
          <div class="st-box">
            <ul class="st-list">
              <li v-for="x in quizzes" :key="x.id" class="st-li">
                <div class="st-main">
                  <component :is="x.url ? 'a' : 'span'" :href="x.url || undefined" target="_blank" rel="noopener" class="st-nm st-link st-one">{{ x.name }}</component>
                  <div class="small muted">{{ quizWhen(x) }} · {{ x.attempts ? t('study.quiz.attempts', { n: x.attempts }) : t('study.quiz.unlimited') }}</div>
                </div>
                <span v-if="x.best != null" class="num small st-nw">{{ fmtNum(x.best) }}{{ x.grade_max ? ` / ${fmtNum(x.grade_max)}` : '' }}</span>
                <span v-else class="small st-faint st-nw">{{ t('study.quiz.noGrade') }}</span>
              </li>
            </ul>
          </div>
        </section>

        <section v-if="otherDeadlines.length" class="st-block">
          <h2 class="st-h">{{ t('study.course.deadlines') }}</h2>
          <div class="st-box">
            <ul class="st-list">
              <li v-for="d in otherDeadlines" :key="d.id || d.name" class="st-li">
                <div class="st-main">
                  <div class="st-nm st-one">{{ d.name }}</div>
                  <div class="small muted">{{ day(d.due) }}</div>
                </div>
                <div class="small st-when" :class="{ bad: soon(d) && d.status !== 'submitted', dim: d.status === 'submitted' || over(d) }">{{ d.status === 'submitted' ? t('study.submitted') : dueLine(d) }}</div>
                <a v-if="d.url" :href="d.url" target="_blank" rel="noopener" class="lnk small st-tap">ISIS</a>
              </li>
            </ul>
          </div>
        </section>
      </template>

      <!-- Grades -->
      <template v-else-if="view === 'grades'">
        <div class="st-box">
          <p v-if="!gradeRows.length" class="muted small st-pad">{{ t('study.grades.none') }}</p>
          <ul v-else class="st-list">
            <li v-for="(g, i) in gradeRows" :key="i" class="st-li st-grade" :class="{ total: g.total }">
              <div class="st-gtop">
                <span class="st-main st-nm">{{ g.name || t('study.grades.total') }}</span>
                <span class="num st-nw">{{ g.grade }}</span>
                <span v-if="g.percent != null" class="small muted num st-pc">{{ Math.round(g.percent) }}%</span>
              </div>
              <div v-if="g.percent != null" class="st-track"><div class="st-fill" :style="{ width: bar(g.percent) }" /></div>
              <div v-if="g.range" class="small st-faint st-nomargin">{{ g.range }}</div>
              <p v-if="g.feedback" class="small muted st-txt">{{ g.feedback }}</p>
            </li>
          </ul>
        </div>
      </template>

      <!-- Announcements -->
      <template v-else-if="view === 'announcements'">
        <div class="st-box">
          <p v-if="!detail.announcements?.length" class="muted small st-pad">{{ t('study.course.noAnnouncements') }}</p>
          <ul v-else class="st-list">
            <li v-for="(a, i) in detail.announcements" :key="i" class="st-li st-ann">
              <div class="st-annh">
                <span class="st-nm st-main">{{ a.subject }}</span>
                <span class="small muted st-nw">{{ day(a.at) }}</span>
              </div>
              <p class="small st-txt" :class="{ clip: !annOpen[i] }">{{ a.text }}</p>
              <button v-if="(a.text || '').length > 160 || (a.text || '').split('\n').length > 3" type="button" class="lnk small st-tap" @click="annOpen = { ...annOpen, [i]: !annOpen[i] }">{{ annOpen[i] ? t('study.less') : t('study.more') }}</button>
            </li>
          </ul>
        </div>
      </template>

      <!-- Info -->
      <template v-else-if="view === 'info'">
        <div class="st-box st-pad">
          <dl class="st-info">
            <dt>{{ t('study.info.name') }}</dt><dd>{{ detail.course.name }}</dd>
            <dt>ISIS</dt><dd><a v-if="course.url" :href="course.url" target="_blank" rel="noopener" class="lnk">{{ t('study.openIsis') }}</a></dd>
            <dt>{{ t('study.semester.label') }}</dt><dd>{{ course.semester_label || '-' }}</dd>
            <dt>{{ t('study.info.synced') }}</dt><dd>{{ course.synced ? `${syncedAgo(course.synced)} · ${day(course.synced)}` : t('study.sync.never') }}</dd>
            <dt>{{ t('study.info.contents') }}</dt>
            <dd>
              <div class="st-chips">
                <span class="pill">{{ t('study.files', detail.counts?.files ?? 0) }}</span>
                <span class="pill">{{ t('study.info.n.assignments', detail.counts?.assignments ?? 0) }}</span>
                <span class="pill">{{ t('study.info.n.quizzes', detail.counts?.quizzes ?? 0) }}</span>
                <span class="pill">{{ t('study.info.n.pages', detail.counts?.pages ?? 0) }}</span>
                <span class="pill">{{ t('study.info.n.grades', detail.counts?.grades ?? 0) }}</span>
                <span class="pill">{{ t('study.info.n.announcements', detail.counts?.announcements ?? 0) }}</span>
              </div>
            </dd>
          </dl>
          <div class="st-bar">
            <button type="button" class="btn sm" :class="{ on: course.pinned }" :disabled="busy === `p${course.id}`" @click="setPinned(course, !course.pinned)">{{ course.pinned ? t('study.setup.unpin') : t('study.setup.pin') }}</button>
            <button type="button" class="btn sm" :disabled="busy === `h${course.id}`" @click="setHidden(course, true)">{{ t('study.setup.hide') }}</button>
          </div>
        </div>
      </template>

      <!-- Materials -->
      <template v-else>
        <p v-if="!detail.sections?.length" class="muted small">{{ t('study.course.filesLater') }}</p>
        <template v-else>
          <input v-model="q" type="search" class="st-find" :placeholder="t('study.course.filter')" :aria-label="t('study.course.filter')">
          <p v-if="!secs.length" class="muted small">{{ t('study.course.noMatch') }}</p>
          <div v-for="s in secs" :key="s.i" class="st-box st-msec">
            <button type="button" class="st-sh" :aria-expanded="isOpen(s.i, s.pos)" @click="toggleSec(s.i, s.pos)">
              <Icon name="chevron-right" :size="15" class="st-chev" :class="{ open: isOpen(s.i, s.pos) }" />
              <span class="st-main st-nm st-sname">{{ s.name || '-' }}</span>
              <span class="small muted">{{ s.items.length }}</span>
            </button>
            <template v-if="isOpen(s.i, s.pos)">
              <div v-if="s.summary" class="st-ssum">
                <p class="small muted st-txt" :class="{ clip2: !sumOpen[s.i] }">{{ s.summary }}</p>
                <button v-if="sumLong(s.summary)" type="button" class="lnk small st-tap" @click="sumOpen = { ...sumOpen, [s.i]: !sumOpen[s.i] }">{{ sumOpen[s.i] ? t('study.less') : t('study.more') }}</button>
              </div>
              <ul class="st-list st-files">
                <li v-for="it in s.items" :key="it.id">
                  <component
                    :is="!it.path && pagesById.has(it.id) ? 'button' : it.path || it.url ? 'a' : 'div'" class="st-item" :class="{ plain: !(it.path || it.url || pagesById.has(it.id)) }"
                    :type="!it.path && pagesById.has(it.id) ? 'button' : undefined" :href="it.path ? fileHref(course.id, it.path) : it.url || undefined"
                    :target="it.path || it.url ? '_blank' : undefined" rel="noopener" :title="it.name"
                    @click="!it.path && pagesById.has(it.id) ? pageOpen = { ...pageOpen, [it.id]: !pageOpen[it.id] } : undefined"
                  >
                    <Icon :name="icon(it)" :size="17" class="st-fi" />
                    <span class="st-main">
                      <span class="st-iname">{{ it.name }}</span>
                      <span v-if="it.description" class="small muted st-one st-idesc">{{ it.description }}</span>
                    </span>
                    <span v-if="!it.path" class="small muted st-kind">{{ kindLabel(it.kind) }}</span>
                    <span v-if="it.size || it.mtime" class="small muted st-nw st-imeta">{{ [bytes(it.size), it.mtime ? dateOnly(it.mtime) : ''].filter(Boolean).join(' · ') }}</span>
                  </component>
                  <div v-if="pageOpen[it.id] && pagesById.get(it.id)" class="st-reader">
                    <p class="small st-txt">{{ pagesById.get(it.id)!.text || t('study.page.empty') }}</p>
                    <a v-if="pagesById.get(it.id)!.url" :href="pagesById.get(it.id)!.url" target="_blank" rel="noopener" class="lnk small st-tap">{{ t('study.openIsis') }}</a>
                  </div>
                </li>
              </ul>
            </template>
          </div>
        </template>
      </template>
    </template>
    <Skeleton v-else kind="rows" :n="5" />
  </div>
</template>

<style scoped>
/* every class here is st-prefixed on purpose: main.css has global .sec/.row/.grid/... that used to leak in and turned
   each materials section into a flex row */
.st { display: flex; flex-direction: column; gap: 14px; min-width: 0; max-width: 960px; width: 100%; margin: 0 auto; }
.st-head { display: flex; align-items: center; gap: 10px 14px; flex-wrap: wrap; }
.st-ttl { margin: 0; font-size: 20px; font-weight: 600; }
.st-sem select { min-width: 150px; max-width: 100%; }
.st-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.st-sync { margin-left: auto; display: flex; align-items: center; gap: 8px; min-width: 0; }
.st-line { overflow-wrap: anywhere; text-align: right; }
.st-bad, .bad { color: var(--bad); }
.st-ok { color: var(--ok); }
.st-faint { color: var(--faint); font-weight: 400; margin-left: 4px; }
.dim { opacity: .55; }
.st-main { flex: 1; min-width: 0; }
.st-nw { white-space: nowrap; }
.st-one { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.st-two { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.st-wrap { overflow-wrap: anywhere; }
.st-nomargin { margin: 0; }
.st-tap { display: inline-flex; align-items: center; min-height: 32px; }
.st-bar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 8px; }
.st-block { display: flex; flex-direction: column; gap: 8px; }
.st-h { margin: 6px 0 0; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); }
.st-box { background: var(--panel); border: 1px solid var(--line); border-radius: var(--radius); min-width: 0; overflow: hidden; }
.st-pad { padding: 14px 16px; margin: 0; }
.st-list { list-style: none; margin: 0; padding: 0; }
.st-li { display: flex; align-items: center; gap: 12px; padding: 10px 16px; min-height: 52px; }
.st-li + .st-li, .st-grp + .st-grp { border-top: 1px solid var(--line); }
.st-grp { padding: 10px 0 2px; }
.st-box > .st-grp:first-child { padding-top: 12px; }
.st-gl { font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); padding: 0 16px 2px; }
.st-box .st-li { }
.st-nm { overflow-wrap: anywhere; }
.st-when { white-space: nowrap; color: var(--muted); text-align: right; }
.st-when.bad { color: var(--bad); }
.st-link { color: var(--text); text-decoration: none; }
a.st-link:hover { color: var(--accent); }
.st-txt { white-space: pre-wrap; overflow-wrap: anywhere; margin: 4px 0 0; line-height: 1.5; }
.st-txt.clip { display: -webkit-box; -webkit-line-clamp: 3; line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.st-txt.clip2 { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

/* overview cards */
.st-cards { display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 640px) { .st-cards { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 900px) { .st-cards { grid-template-columns: repeat(3, 1fr); } }
.st-card { background: var(--panel); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; min-width: 0; transition: border-color var(--dur-fast) var(--ease-out); }
.st-card:hover, .st-card:focus-visible { border-color: var(--line-2); outline: none; }
.st-cname { margin: 0; font-size: 15px; font-weight: 600; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.st-next { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.st-cfoot { margin-top: auto; padding-top: 8px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.st-meta { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; min-width: 0; }

/* course header */
.st-chead { display: flex; flex-direction: column; gap: 6px; }
.st-ctop { display: flex; align-items: flex-start; gap: 16px; }
.st-ct { margin: 0; font-size: 18px; font-weight: 600; overflow-wrap: anywhere; }
.st-cmeta { display: flex; flex-wrap: wrap; gap: 2px 14px; margin-top: 3px; }
.st-ctop .btn { flex: none; }
.st-quick { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; margin: 0 -8px; padding: 0 8px; }
.st-quick::-webkit-scrollbar { display: none; }
.st-q { flex: none; background: none; border: 0; border-radius: var(--radius-sm); color: var(--muted); font: inherit; font-size: 13px; padding: 6px 8px; min-height: 32px; cursor: pointer; white-space: nowrap; transition: color var(--dur-fast), background-color var(--dur-fast); }
@media (hover: hover) { .st-q:hover:not(:disabled) { color: var(--accent); background: var(--accent-soft); } }
.st-q:disabled { opacity: .6; cursor: default; }

/* view switcher: light underline row */
.st-views { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--line); max-width: 100%; }
.st-views::-webkit-scrollbar { display: none; }
.st-views > button { flex: none; display: inline-flex; align-items: center; gap: 6px; background: none; border: 0; border-bottom: 2px solid transparent; margin-bottom: -1px; color: var(--muted); font: inherit; font-size: 13.5px; padding: 8px 10px; min-height: 40px; cursor: pointer; white-space: nowrap; transition: color var(--dur-fast); }
@media (hover: hover) { .st-views > button:hover { color: var(--text); } }
.st-views > button.on { color: var(--accent); border-bottom-color: var(--accent); font-weight: 600; }
.st-vn { font-size: 12px; font-weight: 400; color: var(--faint); }
.st-views > button.on .st-vn { color: var(--muted); }

/* materials */
.st-find { width: 100%; }
.st-msec { display: flex; flex-direction: column; }
.st-sh { display: flex; gap: 8px; align-items: center; width: 100%; background: none; border: 0; color: var(--text); font: inherit; font-weight: 600; padding: 10px 16px; min-height: 48px; cursor: pointer; text-align: left; }
@media (hover: hover) { .st-sh:hover { background: var(--panel-2); } }
.st-sname { overflow-wrap: anywhere; }
.st-chev { flex: none; transition: transform var(--dur-fast) var(--ease-out); color: var(--muted); }
.st-chev.open { transform: rotate(90deg); }
.st-ssum { padding: 0 16px 8px 39px; }
.st-ssum .st-txt { margin: 0; }
.st-files { border-top: 1px solid var(--line); }
.st-files > li + li { border-top: 1px solid var(--line); }
.st-item { display: flex; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; min-height: 48px; padding: 8px 16px; background: none; border: 0; font: inherit; color: var(--text); text-align: left; text-decoration: none; cursor: pointer; }
.st-item.plain { cursor: default; }
@media (hover: hover) { .st-item:not(.plain):hover { background: var(--panel-2); } .st-item:not(.plain):hover .st-iname { color: var(--accent); } }
.st-fi { flex: none; color: var(--muted); }
.st-iname { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.st-idesc { margin-top: 1px; }
.st-kind { flex: none; }
.st-imeta { flex: none; text-align: right; }
.st-reader { margin: 0 16px 10px 45px; padding: 10px 12px; background: var(--panel-2); border-radius: var(--radius-sm); max-height: 60vh; overflow: auto; }
.st-reader .st-txt { margin: 0 0 6px; }

/* assignments */
.st-asg { display: block; padding: 0; }
.st-ahead { display: flex; align-items: center; gap: 12px; width: 100%; background: none; border: 0; color: var(--text); font: inherit; padding: 10px 16px; min-height: 56px; cursor: pointer; text-align: left; }
@media (hover: hover) { .st-ahead:hover { background: var(--panel-2); } }
.st-ahead .st-main { display: flex; flex-direction: column; gap: 2px; }
.st-due { color: var(--muted); }
.st-due.bad { color: var(--bad); }
.st-abody { padding: 2px 16px 14px 43px; display: flex; flex-direction: column; gap: 10px; }
.st-dates { display: flex; flex-wrap: wrap; gap: 4px 14px; }
.st-lbl { display: flex; flex-direction: column; gap: 4px; }
.st-att { display: flex; align-items: center; gap: 8px; min-height: 36px; color: var(--text); text-decoration: none; }
.st-att:hover { color: var(--accent); }

/* grades */
.st-grade { flex-direction: column; align-items: stretch; gap: 6px; padding-top: 12px; padding-bottom: 12px; }
.st-grade.total { background: var(--accent-soft); }
.st-grade.total .st-nm { font-weight: 600; }
.st-gtop { display: flex; align-items: baseline; gap: 10px; }
.st-pc { min-width: 40px; text-align: right; }
.st-track { height: 4px; border-radius: 2px; background: var(--track); overflow: hidden; }
.st-fill { height: 100%; background: var(--accent); border-radius: 2px; }

/* announcements */
.st-ann { display: block; padding-top: 12px; padding-bottom: 10px; }
.st-annh { display: flex; align-items: baseline; gap: 12px; }
.st-ann .st-txt { margin-top: 6px; }

.st-info { display: grid; grid-template-columns: max-content 1fr; gap: 8px 16px; margin: 0 0 12px; }
.st-info dt { color: var(--muted); font-size: 13px; }
.st-info dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
.st-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.btn.on { background: var(--accent-soft); color: var(--accent); border-color: transparent; }

@media (max-width: 640px) {
  .st-sync { margin-left: 0; width: 100%; }
  .st-line { text-align: left; flex: 1; }
  .st-li, .st-item, .st-ahead, .st-sh { padding-left: 12px; padding-right: 12px; }
  .st-gl { padding-left: 12px; padding-right: 12px; }
  .st-ctop { flex-direction: column; gap: 10px; }
  .st-ctop .btn { width: 100%; min-height: 44px; }
  .st-item { align-items: flex-start; padding-top: 10px; padding-bottom: 10px; min-height: 48px; }
  .st-fi { margin-top: 2px; }
  .st-iname { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; }
  .st-ssum { padding-left: 35px; padding-right: 12px; }
  .st-abody { padding-left: 39px; padding-right: 12px; }
  .st-reader { margin-left: 12px; margin-right: 12px; }
  .st-views > button { padding: 8px 9px; }
  .st-cfoot .btn { min-height: 36px; }
}
</style>
