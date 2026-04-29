<script setup>
import { ChartPieIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div class="flex col-span-full w-full items-center justify-center p-2">
    <div
      class="flex justify-center flex-col items-center text-center p-6 w-full bg-neutral-50 border border-neutral-100 rounded-lg"
    >
      <h1 class="text-lg flex justify-center items-center text-neutral-700">
        <ChartPieIcon class="h-6 flex me-2" />
        {{ title ?? $t('screens.chartEmpty.title') }}
      </h1>
      <p class="text-sm text-neutral-500 mt-2">
        {{ subtitle ?? $t('screens.chartEmpty.subtitle') }}
      </p>
    </div>
  </div>
</template>
