<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  url: String,
})
</script>

<template>
  <RouterLink
    :to="url"
    class="border border-neutral-300 bg-neutral-100 text-neutral-500 hover:bg-neutral-400 rounded-lg p-2 mr-2 mt-2 md:mt-0 w-full flex justify-center hover:bg-neutral-50 hover:border hover:border-[#e882b2] hover:text-[#e882b2]"
  >
    <slot></slot>
  </RouterLink>
</template>
