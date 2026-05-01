<script setup>
import {
  NewspaperIcon,
  DocumentChartBarIcon,
  ClockIcon,
  ExclamationCircleIcon,
} from '@heroicons/vue/24/outline'
import WelcomeCard from '@/components/WelcomeCard.vue'
import UserAvatar from '@/components/UserAvatar.vue'
import { useAuthStore } from '@/stores/auth.store'
import { reactive, onMounted } from 'vue'
import axios from 'axios'

const authStore = useAuthStore()

const state = reactive({
  stats: {
    total: 0,
    read: 0,
  },
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(`/api/home`)
    state.stats = response.data.data
  } catch (error) {
    state.isError = true
    console.error('Error fetching home data', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="flex col flex-col justify-center items-center mt-24">
    <UserAvatar
      v-if="authStore.user?.id"
      :userId="authStore.user.id"
      :size="72"
      :alt="authStore.user.name"
      class="mb-4"
    />
    <div>
      <h1 class="text-5xl font-thin">
        {{ $t('views.home.message', { name: authStore.user.name }) }}
      </h1>
    </div>

    <div
      class="flex grid grid-cols-auto md:grid-cols-2 xl:grid-cols-3 my-4 mx-10 mt-16"
    >
      <WelcomeCard cardLink="documents/statistics" v-if="!state.isError">
        <h2 class="flex items-center text-3xl font-light">
          <DocumentChartBarIcon class="h-8 w-8 me-4" />
          {{ $t('views.home.cards.statistics.title') }}
        </h2>
        <div class="mt-4">
          <div class="flex flex-row items-center gap-2">
            <h2 class="flex items-center text-xl font-light">
              {{ $t('views.home.cards.statistics.total') }}
            </h2>

            <div
              v-if="state.isLoading"
              class="flex rounded w-10 h-6 bg-gray-400 animate-pulse"
            ></div>
            <div v-else>
              <h2 class="text-xl">{{ state.stats.total }}</h2>
            </div>
          </div>
          <small class="text-neutral-600 text-xs">
            {{ $t('views.home.cards.statistics.total_description') }}
          </small>
          <div class="flex flex-row items-center gap-2 mt-3">
            <h2 class="flex items-center text-xl font-light">
              {{ $t('views.home.cards.statistics.read') }}
            </h2>
            <div
              v-if="state.isLoading"
              class="flex rounded w-10 h-6 bg-gray-400 animate-pulse"
            ></div>
            <div v-else>
              <h2 class="text-xl">{{ state.stats.read }}</h2>
            </div>
          </div>
          <small class="text-neutral-600 text-xs">
            {{ $t('views.home.cards.statistics.read_description') }}
          </small>
        </div>
      </WelcomeCard>
      <WelcomeCard v-else>
        <h1 class="text-2xl flex justify-center text-red-800">
          <ExclamationCircleIcon class="h-8 flex me-2" />
          {{ $t('screens.error.title') }}
        </h1>
        <p class="text-gray-700 mt-4">
          {{ $t('screens.error.subtitle') }}
        </p>
      </WelcomeCard>
      <WelcomeCard cardLink="/documents">
        <h2 class="flex items-center text-3xl font-light">
          <NewspaperIcon class="h-8 w-8 me-4" />
          {{ $t('views.home.cards.documents.title') }}
        </h2>
        <p class="mt-4">
          {{ $t('views.home.cards.documents.description') }}
        </p>
      </WelcomeCard>
      <WelcomeCard cardLink="/documents/history">
        <h2 class="flex items-center text-3xl font-light">
          <ClockIcon class="h-8 w-8 me-4" />
          {{ $t('views.home.cards.history.title') }}
        </h2>
        <p class="mt-4">
          {{ $t('views.home.cards.history.description') }}
        </p>
      </WelcomeCard>
    </div>
  </div>
</template>
