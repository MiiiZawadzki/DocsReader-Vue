<script setup>
import { ArrowLeftStartOnRectangleIcon } from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth.store'
import UnderlineButton from '@/components/UnderlineButton.vue'

const authStore = useAuthStore()
</script>

<template>
  <UnderlineButton class="cursor-pointer" @click="authStore.logout()">
    <ArrowLeftStartOnRectangleIcon
      class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
    />
    <span>{{ $t('menu.items.logout') }}</span>
  </UnderlineButton>
</template>
