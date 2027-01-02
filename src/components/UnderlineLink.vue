<script setup>
import { RouterLink } from 'vue-router'
import UnderlineDecor from '@/components/UnderlineDecor.vue'

defineProps({
  to: { type: [String, Object], required: true },
  fullWidth: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink
    :to="to"
    :class="[
      'group relative inline-flex items-center gap-1.5 bg-transparent text-sm text-neutral-700 hover:text-app-red focus-within:text-app-red px-3 py-2 transition-colors focus:outline-hidden',
      fullWidth ? 'w-full justify-center' : '',
    ]"
  >
    <slot />
    <UnderlineDecor />
  </RouterLink>
</template>
