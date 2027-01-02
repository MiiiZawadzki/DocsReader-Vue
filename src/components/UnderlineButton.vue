<script setup>
import UnderlineDecor from '@/components/UnderlineDecor.vue'

defineProps({
  type: { type: String, default: 'button' },
  fullWidth: { type: Boolean, default: false },
  size: { type: String, default: 'sm' }, // 'sm' | 'md'
})
</script>

<template>
  <button
    :type="type"
    :class="[
      'group relative inline-flex items-center gap-1.5 bg-transparent hover:text-app-red focus-within:text-app-red transition-colors focus:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
      size === 'md'
        ? 'text-base font-medium text-neutral-800 px-4 py-3'
        : 'text-sm text-neutral-700 px-3 py-2',
      fullWidth ? 'w-full justify-center' : '',
    ]"
  >
    <slot />
    <UnderlineDecor />
  </button>
</template>
