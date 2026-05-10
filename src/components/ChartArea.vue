<script setup>
defineProps({
  name: {
    type: String,
    required: false,
    default: '',
  },
  description: {
    type: String,
    required: false,
    default: '',
  },
})
</script>

<template>
  <div
    class="bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm overflow-hidden transition duration-200 hover:shadow-md last:odd:col-span-full"
  >
    <div class="p-6 border-b border-neutral-100">
      <h3 class="text-sm font-medium uppercase tracking-wide text-neutral-700">
        {{ name }}
      </h3>
      <p class="mt-1 text-xs text-neutral-500 leading-relaxed">
        {{ description }}
      </p>
    </div>
    <div class="p-6">
      <slot />
    </div>
  </div>
</template>
