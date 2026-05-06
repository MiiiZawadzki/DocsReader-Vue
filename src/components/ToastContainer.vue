<script setup>
import { useToasts } from '@/composables/useToasts'

const { toasts, dismissToast } = useToasts()

const typeClass = {
  info: 'bg-white text-gray-800 border-l-4 border-[#e882b2]',
  success: 'bg-white text-gray-800 border-l-4 border-emerald-500',
  warning: 'bg-white text-gray-800 border-l-4 border-amber-500',
}
</script>

<template>
  <div
    class="fixed top-5 right-5 z-50 flex flex-col gap-3 w-[min(360px,calc(100vw-2.5rem))]"
  >
    <div
      v-for="toast in toasts"
      :key="toast.id"
      :class="['rounded-lg shadow-lg p-4 flex items-start gap-3', typeClass[toast.type] || typeClass.info]"
      role="status"
    >
      <div class="flex-1 text-sm">{{ toast.message }}</div>
      <button
        class="text-gray-400 hover:text-gray-600 text-lg leading-none"
        @click="dismissToast(toast.id)"
        aria-label="Dismiss"
      >
        &times;
      </button>
    </div>
  </div>
</template>
