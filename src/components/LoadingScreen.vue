<script setup>
defineProps({
  title: String,
  subtitle: String,
})
</script>

<template>
  <div
    class="flex col-span-full justify-center flex-col items-center text-center p-6 w-full bg-white shadow-lg rounded-lg"
  >
    <div class="p-10">
      <div class="flex flex-row items-center space-x-2">
        <div
          class="flex space-x-2 justify-center items-center bg-white"
          style="margin-top: 2.5%"
        >
          <span class="sr-only">Loading...</span>
          <div
            class="h-4 w-4 bg-neutral-600 rounded-full animate-bounce [animation-delay:-0.3s]"
          ></div>
          <div
            class="h-4 w-4 bg-neutral-700 rounded-full animate-bounce [animation-delay:-0.15s]"
          ></div>
          <div class="h-4 w-4 bg-neutral-800 rounded-full animate-bounce"></div>
        </div>
        <h1 class="text-2xl flex justify-center items-center text-neutral-600">
          {{ title ?? $t('screens.loading.title') }}
        </h1>
      </div>
      <p class="text-neutral-700 mt-4">
        {{ subtitle ?? $t('screens.loading.subtitle') }}
      </p>
    </div>
  </div>
</template>
