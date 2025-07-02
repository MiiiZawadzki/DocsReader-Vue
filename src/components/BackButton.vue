<script setup>
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import { RouterLink } from 'vue-router'

defineProps({
  to: String,
})
</script>

<template>
  <RouterLink
    :to="to"
    class="flex justify-center items-center text-neutral-900 w-fit h-fit border-neutral-500 cursor-pointer border-b-2 m-3 py-2 px-3 text-nowrap hover:bg-neutral-300"
  >
    <ArrowLeftIcon class="p-0 m-0 w-h h-5 me-1" />
    <p>{{ $t('general.back') }}</p>
  </RouterLink>
</template>
