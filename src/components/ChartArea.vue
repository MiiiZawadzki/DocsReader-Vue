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
  <div class="bg-gray-200 rounded-lg shadow-lg last:odd:col-span-full">
    <div class="p-5">
      <h3 class="text-xl">{{ name }}</h3>
      <small class="text-gray-600">
        {{ description }}
      </small>
    </div>
    <slot></slot>
  </div>
</template>
