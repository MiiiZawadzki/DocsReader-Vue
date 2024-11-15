<script setup>
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';
import { RouterLink } from 'vue-router';

defineProps({
    to: String
})
</script>

<template>
      <RouterLink
        :to=to
        class="flex border rounded-lg bg-gray-200 justify-center items-center h-fit m-3 px-3 py-2"
      >
      <ArrowLeftIcon class="p-0 m-0 w-h h-5 me-1" />
      <p>{{ $t('general.back') }}</p>
      </RouterLink>
</template>