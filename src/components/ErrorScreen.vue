<script setup>
import { ArrowPathIcon, ExclamationCircleIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: String,
  subtitle: String,
})

const reloadPage = () => {
  window.location.reload()
}
</script>

<template>
  <div
    class="col-span-full bg-white rounded-2xl ring-1 ring-red-200 shadow-xs p-10 text-center"
  >
    <div
      class="inline-flex items-center justify-center h-12 w-12 rounded-full bg-red-50 text-red-600 mb-4"
    >
      <ExclamationCircleIcon class="h-6 w-6" />
    </div>
    <h2 class="text-xl font-medium text-red-700">
      {{ title ?? $t('screens.error.title') }}
    </h2>
    <p class="mt-2 text-sm text-neutral-600 max-w-md mx-auto">
      {{ subtitle ?? $t('screens.error.subtitle') }}
    </p>
    <button
      type="button"
      @click="reloadPage"
      class="mt-6 inline-flex items-center gap-2 rounded-lg bg-white ring-1 ring-neutral-200 hover:ring-app-red/40 hover:text-app-red shadow-xs hover:shadow-md px-4 py-2 text-sm text-neutral-700 transition focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red"
    >
      <ArrowPathIcon class="h-4 w-4" />
      {{ $t('screens.error.reloadButtonText') }}
    </button>
  </div>
</template>
