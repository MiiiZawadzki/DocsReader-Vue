<script setup>
import { ExclamationCircleIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div class="flex col-span-full w-full items-center justify-center p-2">
    <div
      class="flex justify-center flex-col items-center text-center p-6 w-full bg-red-50 border-red-100 rounded-lg"
    >
      <h1 class="text-lg flex justify-center text-red-800">
        <ExclamationCircleIcon class="h-6 flex me-2" />
        {{ title ?? $t('screens.error.title') }}
      </h1>
    </div>
  </div>
</template>
