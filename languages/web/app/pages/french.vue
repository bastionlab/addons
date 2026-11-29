<script setup lang="ts">
// the French link lands on Languages → French
await navigateTo({ path: '/languages', query: { l: 'fr' } }, { replace: true })
</script>

<template>
  <div />
</template>
