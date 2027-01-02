<script setup>
import { Button } from '@/components/ui/button'

defineProps({
  type: { type: String, default: 'button' },
  fullWidth: { type: Boolean, default: false },
  size: { type: String, default: 'sm' }, // 'sm' | 'md'
})
</script>

<template>
  <Button
    variant="underline"
    :size="size === 'md' ? 'lg' : 'default'"
    :type="type"
    :class="{ 'w-full justify-center': fullWidth }"
  >
    <slot />
  </Button>
</template>
