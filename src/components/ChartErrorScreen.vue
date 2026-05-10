<script setup>
import { ExclamationCircleIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div
    class="flex flex-col items-center justify-center gap-2 py-10 text-center"
  >
    <ExclamationCircleIcon class="h-6 w-6 text-red-600" />
    <p class="text-sm font-medium text-red-700">
      {{ title ?? $t('screens.error.title') }}
    </p>
    <p v-if="subtitle" class="text-xs text-neutral-500">
      {{ subtitle }}
    </p>
  </div>
</template>
