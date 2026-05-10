<script setup>
import UnderlineLink from '@/components/UnderlineLink.vue'

defineProps({
  to: String,
})
</script>

<template>
  <UnderlineLink :to="to">
    <slot />
  </UnderlineLink>
</template>
