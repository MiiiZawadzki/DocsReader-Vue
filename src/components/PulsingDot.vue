<script setup>
import { computed } from 'vue'

const props = defineProps({
  color: { type: String, default: 'app-red' },
  size: { type: [String, Number], default: 1.5 },
})

const sizeClass = computed(() => {
  const v = String(props.size)
  if (v === '2') return 'h-2 w-2'
  if (v === '2.5') return 'h-2.5 w-2.5'
  return 'h-1.5 w-1.5'
})

const colorClass = computed(() => `bg-${props.color}`)
</script>

<template>
  <span :class="['relative inline-flex shrink-0', sizeClass]">
    <span
      :class="[
        'absolute inset-0 rounded-full opacity-75 animate-ping',
        colorClass,
      ]"
    ></span>
    <span :class="['relative rounded-full', sizeClass, colorClass]"></span>
  </span>
</template>
