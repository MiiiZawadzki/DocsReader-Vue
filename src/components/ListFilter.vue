<script setup>
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/vue/24/outline'

defineProps({
  type: String,
  name: String,
  placeholder: String,
})
</script>

<template>
  <div class="flex items-center gap-2">
    <input
      :type="type"
      :name="name"
      :placeholder="placeholder"
      class="w-full bg-white ring-1 ring-neutral-200 rounded-lg px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-app-red/40 transition"
    />
    <div class="flex flex-col gap-1 shrink-0">
      <button
        type="button"
        :aria-label="`Sort ${name} ascending`"
        class="inline-flex h-5 w-6 items-center justify-center rounded text-neutral-500 hover:text-app-red hover:bg-app-red/10 transition-colors"
      >
        <ChevronUpIcon class="h-3 w-3" />
      </button>
      <button
        type="button"
        :aria-label="`Sort ${name} descending`"
        class="inline-flex h-5 w-6 items-center justify-center rounded text-neutral-500 hover:text-app-red hover:bg-app-red/10 transition-colors"
      >
        <ChevronDownIcon class="h-3 w-3" />
      </button>
    </div>
  </div>
</template>
