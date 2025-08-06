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
  <div class="p-10">
    <h1 class="text-5xl font-extralight">
      {{ $t('views.settings.title') }}
    </h1>

    <div class="mt-10">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <SettingsPanel
        v-if="!state.isError && !state.isLoading"
        :user="state.user"
        :isLoading="state.isLoading"
      />
    </div>
  </div>
</template>
