<script setup>
import { ChartPieIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div
    class="flex flex-col items-center justify-center gap-2 py-10 text-center"
  >
    <div
      class="inline-flex items-center justify-center h-10 w-10 rounded-full bg-neutral-100 text-neutral-400"
    >
      <ChartPieIcon class="h-5 w-5" />
    </div>
    <p class="text-sm font-medium text-neutral-700">
      {{ title ?? $t('screens.chartEmpty.title') }}
    </p>
    <p class="text-xs text-neutral-500">
      {{ subtitle ?? $t('screens.chartEmpty.subtitle') }}
    </p>
  </div>
</template>
