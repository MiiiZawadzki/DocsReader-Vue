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
  <div>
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
