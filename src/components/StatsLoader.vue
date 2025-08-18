<script setup>
import { CalculatorIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <div
    class="border rounded m-5 p-5 flex flex-row items-center justify-center text-neutral-500 bg-gray-100 shadow-lg"
  >
    <CalculatorIcon
      class="h-6 w-6 text-gray-500 me-3 animate-bounce [animation-delay:-0.3s]"
    />
    <h4 class="animate-pulse">
      {{ $t('screens.stats_loader.title') }}
    </h4>
  </div>
</template>
