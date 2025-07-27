<script setup>
defineProps({
  onClick: {
    type: Function,
    required: false,
    default: () => {},
  },
})
</script>

<template>
  <button
    class="flex flex-row justify-center items-center w-fit border-neutral-500 transition-colors duration-300 border-b-2 p-2 text-nowrap hover:bg-neutral-300"
    @click="onClick"
  >
    <slot></slot>
  </button>
</template>
