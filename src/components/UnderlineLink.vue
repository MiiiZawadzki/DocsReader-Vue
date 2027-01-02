<script setup>
import { RouterLink } from 'vue-router'
import { Button } from '@/components/ui/button'

defineProps({
  to: { type: [String, Object], required: true },
  fullWidth: { type: Boolean, default: false },
})
</script>

<template>
  <Button
    variant="underline"
    as-child
    :class="{ 'w-full justify-center': fullWidth }"
  >
    <RouterLink :to="to">
      <slot />
    </RouterLink>
  </Button>
</template>
