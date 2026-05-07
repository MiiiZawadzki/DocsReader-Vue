<script setup>
import { ArrowLeftStartOnRectangleIcon } from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
</script>

<template>
  <button
    type="button"
    @click="authStore.logout()"
    class="group relative inline-flex items-center gap-1.5 cursor-pointer bg-transparent text-sm text-neutral-700 hover:text-app-red focus-within:text-app-red px-3 py-2 transition-colors focus:outline-none"
  >
    <ArrowLeftStartOnRectangleIcon
      class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
    />
    <span>{{ $t('menu.items.logout') }}</span>
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-neutral-300"
    ></span>
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-app-red origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-300 ease-out"
    ></span>
  </button>
</template>
