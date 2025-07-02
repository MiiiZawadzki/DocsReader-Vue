<script setup>
import { ArrowLeftStartOnRectangleIcon } from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
</script>

<template>
  <a
    @click.prevent="authStore.logout()"
    class="flex flex-row justify-center items-center text-neutral-200 md:text-neutral-800 md:w-fit h-fit border-neutral-500 cursor-pointer border-b-2 m-3 px-3 py-2 text-nowrap hover:bg-neutral-600 md:hover:bg-neutral-300"
  >
    <ArrowLeftStartOnRectangleIcon class="p-0 m-0 w-h h-5 me-1" />
    <p>{{ $t('menu.items.logout') }}</p>
  </a>
</template>
