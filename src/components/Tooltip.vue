<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  position: {
    type: String,
    default: 'top',
    validator: (v) => ['top', 'bottom', 'left', 'right'].includes(v),
  },
})

const tooltipClass = computed(() => {
  switch (props.position) {
    case 'bottom':
      return 'top-full left-1/2 -translate-x-1/2 mt-2'
    case 'left':
      return 'right-full top-1/2 -translate-y-1/2 mr-2'
    case 'right':
      return 'left-full top-1/2 -translate-y-1/2 ml-2'
    case 'top':
    default:
      return 'bottom-full left-1/2 -translate-x-1/2 mb-2'
  }
})

const arrowClass = computed(() => {
  switch (props.position) {
    case 'bottom':
      return 'bottom-full left-1/2 -translate-x-1/2 -mb-1'
    case 'left':
      return 'left-full top-1/2 -translate-y-1/2 -ml-1'
    case 'right':
      return 'right-full top-1/2 -translate-y-1/2 -mr-1'
    case 'top':
    default:
      return 'top-full left-1/2 -translate-x-1/2 -mt-1'
  }
})
</script>

<template>
  <span class="group relative inline-flex">
    <slot />
    <span
      role="tooltip"
      :class="[
        'pointer-events-none absolute z-50 whitespace-nowrap rounded-md bg-neutral-900 text-white text-xs font-medium px-2.5 py-1.5 shadow-lg ring-1 ring-black/5',
        'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100',
        'transition-opacity duration-150',
        tooltipClass,
      ]"
    >
      {{ text }}
      <span
        aria-hidden="true"
        :class="['absolute w-2 h-2 bg-neutral-900 rotate-45', arrowClass]"
      ></span>
    </span>
  </span>
</template>
