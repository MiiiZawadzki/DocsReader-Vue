<script setup>
defineProps({
  url: Object,
  isActive: Boolean,
})
</script>

<template>
  <RouterLink
    :to="url"
    :class="[
      'flex flex-row justify-center items-center w-fit  border-b-2 p-2 text-nowrap transition-colors duration-300 hover:bg-neutral-300',
      isActive
        ? 'text-[#e882b2] border-[#e882b2]'
        : 'text-neutral-500 border-neutral-500',
    ]"
  >
    <slot></slot>
  </RouterLink>
</template>
