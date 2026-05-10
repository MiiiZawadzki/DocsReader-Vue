<script setup>
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <button
    type="button"
    class="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-app-red px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2"
  >
    <MagnifyingGlassIcon class="h-4 w-4" />
    <span>{{ $t('views.documents.search_button') }}</span>
  </button>
</template>
