<script setup>
import { InboxIcon } from '@heroicons/vue/24/outline'

defineProps({
  title: String,
  subtitle: String,
  visible: Boolean,
})
</script>

<template>
  <div
    v-if="visible"
    class="col-span-full bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-12 text-center"
  >
    <div
      class="inline-flex items-center justify-center h-12 w-12 rounded-full bg-neutral-100 text-neutral-400 mb-4"
    >
      <InboxIcon class="h-6 w-6" />
    </div>
    <h2 class="text-xl font-medium text-neutral-800">
      {{ title ?? $t('screens.empty.title') }}
    </h2>
    <p class="mt-2 text-sm text-neutral-600 max-w-md mx-auto">
      {{ subtitle ?? $t('screens.empty.subtitle') }}
    </p>
  </div>
</template>
