<script setup>
import { UserPlusIcon } from '@heroicons/vue/24/outline'
defineProps({
  user: String,
})
</script>

<template>
  <small class="me-2 flex flex-row justify-start items-center">
    <UserPlusIcon class="h-4 me-1" />
    {{ user }}
  </small>
</template>
