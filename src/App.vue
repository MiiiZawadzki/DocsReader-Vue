<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'

import Menu from '@/components/Menu.vue'
import ResponsiveMenu from '@/components/ResponsiveMenu.vue'
import LocaleChanger from '@/components/LocaleChanger.vue'
import LogoutButton from '@/components/LogoutButton.vue'
import ToastContainer from '@/components/ToastContainer.vue'
import { useGlobalRealtime } from '@/composables/useGlobalRealtime'

useGlobalRealtime()

const route = useRoute()
const showHeader = computed(() => !route.meta.guestPage)
</script>

<template>
  <div class="flex h-screen bg-gray-100">
    <!-- sidebar -->
    <Menu :showHeader="showHeader" />

    <!-- Main content -->
    <div v-if="showHeader" class="flex flex-col flex-1 overflow-y-auto">
      <ResponsiveMenu />

      <div class="flex flex-col min-w-full h-screen">
        <div class="hidden items-center justify-end gap-2 px-6 py-3 md:flex">
          <LocaleChanger />
          <LogoutButton />
        </div>
        <div class="flex-1 min-h-0">
          <RouterView />
        </div>
      </div>
    </div>
    <div v-else class="min-w-full">
      <RouterView />
    </div>
    <ToastContainer />
  </div>
</template>
