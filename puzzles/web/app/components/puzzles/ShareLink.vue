<script setup lang="ts">
/** owner only: a public link that opens just Puzzles (made by dash-share, see server/utils/puzzleShare.ts) */
const { t } = useI18n()
const { toast } = useToast()
const open = ref(false)
const busy = ref(false)
const err = ref('')
const st = ref<{ funnel: { on: boolean, host: string | null }, links: { id: string, url: string | null, uses: number, visitors: number }[] } | null>(null)
const link = computed(() => st.value?.links[0] ?? null)

async function load() {
  try { st.value = await $fetch('/api/puzzle-share'); err.value = '' } catch (e: any) { err.value = e?.data?.statusMessage || t('puzzles.share.error') }
}
async function act(body: { action: 'create' | 'revoke', id?: string }) {
  busy.value = true
  try { st.value = await $fetch('/api/puzzle-share', { method: 'POST', body }); err.value = '' } catch (e: any) { err.value = e?.data?.statusMessage || t('puzzles.share.error') }
  busy.value = false
}
async function copy() {
  if (!link.value?.url) return
  try { await navigator.clipboard.writeText(link.value.url); toast(t('puzzles.share.copied')) } catch { err.value = t('puzzles.share.error') }
}
function toggle() { open.value = !open.value; if (open.value) load() }
</script>

<template>
  <div class="pz-share">
    <button class="btn sm" :aria-expanded="open" @click="toggle">{{ t('puzzles.share.button') }}</button>
    <section v-if="open" class="pz-sharep">
      <p class="muted small">{{ t('puzzles.share.about') }}</p>
      <p v-if="st && !st.funnel.on" class="errbox small">{{ t('puzzles.share.funnelOff') }}</p>
      <p v-if="err" class="errbox small">{{ err }}</p>
      <template v-if="link">
        <input class="pz-surl" readonly :value="link.url || t('puzzles.share.noHost')" :aria-label="t('puzzles.share.link')" @focus="($event.target as HTMLInputElement).select()">
        <div class="pz-sact">
          <button class="btn sm primary" :disabled="!link.url" @click="copy"><Icon name="copy" :size="15" />{{ t('puzzles.share.copy') }}</button>
          <button class="btn sm danger" :disabled="busy" @click="act({ action: 'revoke', id: link.id })">{{ t('puzzles.share.revoke') }}</button>
          <span class="faint small">{{ t('puzzles.share.opened', { n: link.uses }) }}</span>
        </div>
      </template>
      <button v-else-if="st" class="btn sm primary" :disabled="busy" @click="act({ action: 'create' })">{{ t('puzzles.share.create') }}</button>
    </section>
  </div>
</template>

<style>
.pz-share { display: flex; flex-direction: column; gap: 8px; }
.pz-sharep { display: flex; flex-direction: column; gap: 8px; padding: 12px; border: 1px solid var(--line); border-radius: var(--radius-sm); background: var(--panel-2); }
.pz-sharep p { margin: 0; }
.pz-sact { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
</style>
