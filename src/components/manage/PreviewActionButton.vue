<script setup>
defineProps({
  url: Object,
})
</script>

<template>
  <RouterLink
    :to="url"
    class="flex flex-row justify-center items-center w-fit text-neutral-500 border-neutral-500 border-b-2 p-2 text-nowrap transition-colors duration-300 hover:bg-neutral-300"
  >
    <slot></slot>
  </RouterLink>
</template>
