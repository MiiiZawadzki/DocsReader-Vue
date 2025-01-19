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
  <div class="flex col-span-full w-full items-center justify-center">
    <div
      class="flex justify-center flex-col items-center text-center p-6 w-full bg-red-50 shadow-lg border-2 border-red-100 rounded-lg"
    >
      <h1 class="text-2xl flex justify-center text-red-800">
        <ExclamationCircleIcon class="h-8 flex me-2" />
        {{ title ?? $t('screens.error.title') }}
      </h1>
      <p class="text-gray-700 mt-4">
        {{ subtitle ?? $t('screens.error.subtitle') }}
      </p>
      <button
        @click="reloadPage"
        class="mt-6 px-4 py-2 flex justify-center items-center bg-white border text-neutral-500 rounded hover:bg-neutral-100"
      >
        <ArrowPathIcon class="h-4 flex me-2" />
        {{ $t('screens.error.reloadButtonText') }}
      </button>
    </div>
  </div>
</template>
