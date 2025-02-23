<script setup>
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <button
    class="flex flex-row justify-center items-center w-fit border-neutral-500 transition-colors duration-300 border-b-2 p-2 text-nowrap hover:bg-neutral-300"
  >
    <MagnifyingGlassIcon class="h-5 me-2" />
    {{ $t('views.documents.search_button') }}
  </button>
</template>
