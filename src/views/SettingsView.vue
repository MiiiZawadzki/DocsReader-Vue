<script setup>
import { reactive, onMounted } from 'vue'
import axios from 'axios'

import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import SettingsPanel from '@/components/settings/SettingsPanel.vue'

const state = reactive({
  user: {},
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(`/api/settings`)
    state.user = response.data.user
  } catch (error) {
    state.isError = true
    console.error('Error fetching user', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
    <h1
      class="text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none"
    >
      {{ $t('views.settings.title') }}
    </h1>
    <p class="mt-3 text-sm text-neutral-500">
      {{ $t('views.settings.subtitle') }}
    </p>

    <div class="mt-8">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <SettingsPanel v-else :user="state.user" :isLoading="state.isLoading" />
    </div>
  </div>
</template>

<style scoped>
.documents-bg {
  --crosshair: url("data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'><path d='M9 0v18M0 9h18' stroke='%230f172a' stroke-opacity='0.15' stroke-width='1'/></svg>");

  background-image:
    var(--crosshair), var(--crosshair), var(--crosshair),
    radial-gradient(circle, rgba(15, 23, 42, 0.1) 1px, transparent 1px);
  background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  background-position:
    24px 24px,
    24px calc(100% - 24px),
    calc(100% - 24px) calc(100% - 24px),
    0 0;
  background-size:
    18px 18px,
    18px 18px,
    18px 18px,
    24px 24px;
}
</style>
