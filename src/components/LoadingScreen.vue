<script setup>
defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div
    class="col-span-full bg-white rounded-2xl ring-1 ring-neutral-200 shadow-xs p-12 text-center"
  >
    <div class="flex items-center justify-center gap-3">
      <span class="sr-only">Loading...</span>
      <span
        class="h-2.5 w-2.5 rounded-full bg-app-red/70 animate-bounce [animation-delay:-0.3s]"
      ></span>
      <span
        class="h-2.5 w-2.5 rounded-full bg-app-red/85 animate-bounce [animation-delay:-0.15s]"
      ></span>
      <span class="h-2.5 w-2.5 rounded-full bg-app-red animate-bounce"></span>
    </div>
    <h2 class="mt-5 text-xl font-medium text-neutral-800">
      {{ title ?? $t('screens.loading.title') }}
    </h2>
    <p class="mt-2 text-sm text-neutral-600 max-w-md mx-auto">
      {{ subtitle ?? $t('screens.loading.subtitle') }}
    </p>
  </div>
</template>
