<script setup>
import { ArrowRightIcon } from '@heroicons/vue/24/outline'

defineProps({
  to: { type: String, required: true },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
})
</script>

<template>
  <RouterLink
    :to="to"
    class="group flex flex-col bg-white rounded-2xl ring-1 ring-neutral-200 shadow-xs p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-app-red/40 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3 text-neutral-800">
        <slot name="icon" />
        <h3 class="text-lg font-medium">{{ title }}</h3>
      </div>
      <ArrowRightIcon
        class="h-4 w-4 text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-app-red"
      />
    </div>
    <p class="mt-3 text-sm leading-relaxed text-neutral-600 line-clamp-3">
      {{ description }}
    </p>
  </RouterLink>
</template>
