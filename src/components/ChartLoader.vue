<script setup></script>

<template>
  <div class="flex items-center justify-center gap-2.5 py-12">
    <span class="sr-only">Loading...</span>
    <span
      class="h-2.5 w-2.5 rounded-full bg-app-red/70 animate-bounce [animation-delay:-0.3s]"
    ></span>
    <span
      class="h-2.5 w-2.5 rounded-full bg-app-red/85 animate-bounce [animation-delay:-0.15s]"
    ></span>
    <span class="h-2.5 w-2.5 rounded-full bg-app-red animate-bounce"></span>
    <span class="ms-2 text-sm text-neutral-500 animate-pulse">
      {{ $t('screens.chart_loader.title') }}
    </span>
  </div>
</template>
