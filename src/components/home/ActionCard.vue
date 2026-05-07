<script setup>
defineProps({
  to: { type: String, required: true },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
})
</script>

<template>
  <RouterLink
    :to="to"
    class="group flex flex-col bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-app-red/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3 text-neutral-800">
        <slot name="icon" />
        <h3 class="text-lg font-medium">{{ title }}</h3>
      </div>
      <span
        aria-hidden="true"
        class="text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-app-red"
      >
        →
      </span>
    </div>
    <p class="mt-3 text-sm leading-relaxed text-neutral-600 line-clamp-3">
      {{ description }}
    </p>
  </RouterLink>
</template>
