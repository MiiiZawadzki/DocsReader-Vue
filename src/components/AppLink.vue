<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: String,
})
</script>

<template>
  <RouterLink
    class="flex flex-row justify-center items-center w-fit border-neutral-500 transition-colors duration-300 border-b-2 p-2 text-nowrap hover:bg-neutral-300"
    :to="to"
  >
    <slot></slot>
  </RouterLink>
</template>
