<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: [String, Object],
  title: String,
  variant: { type: String, default: 'default' },
})
</script>

<template>
  <RouterLink
    :to="to"
    :title="title"
    :aria-label="title"
    :class="[
      'inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-1',
      variant === 'danger'
        ? 'text-neutral-400 hover:bg-red-50 hover:text-red-600 focus-visible:ring-red-500'
        : 'text-neutral-400 hover:bg-neutral-100 hover:text-app-red focus-visible:ring-app-red',
    ]"
  >
    <slot />
  </RouterLink>
</template>
