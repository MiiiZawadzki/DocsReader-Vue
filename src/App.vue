<script setup>
import { RouterView, useRoute } from 'vue-router'

import AppLayout from '@/layouts/AppLayout.vue'
import GuestLayout from '@/layouts/GuestLayout.vue'
import ToastContainer from '@/components/ToastContainer.vue'
import { useGlobalRealtime } from '@/composables/useGlobalRealtime'

useGlobalRealtime()

const route = useRoute()
</script>

<template>
  <component :is="route.meta.guestPage ? GuestLayout : AppLayout">
    <RouterView />
  </component>
  <ToastContainer />
</template>
