<script setup>
import axios from 'axios'
import { reactive, onMounted, onBeforeUnmount } from 'vue'
import { NewspaperIcon, ClockIcon } from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth.store'
import { onDocumentRead } from '@/composables/useGlobalRealtime'
import GreetingHeader from '@/components/home/GreetingHeader.vue'
import HomeStatsCard from '@/components/home/HomeStatsCard.vue'
import ActionCard from '@/components/home/ActionCard.vue'

const authStore = useAuthStore()

const state = reactive({
  stats: {
    total: 0,
    read: 0,
  },
  isLoading: true,
  isError: false,
})

let unsubscribeRead = () => {}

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

  unsubscribeRead = onDocumentRead(() => {
    if (state.isError) return
    const next = state.stats.read + 1
    state.stats.read =
      state.stats.total > 0 ? Math.min(next, state.stats.total) : next
  })
})

onBeforeUnmount(() => unsubscribeRead())
</script>

<template>
  <div>
    <GreetingHeader :name="authStore.user?.name" :userId="authStore.user?.id" />

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      <HomeStatsCard
        :total="state.stats.total"
        :read="state.stats.read"
        :is-loading="state.isLoading"
        :is-error="state.isError"
        class="md:col-span-2 xl:col-span-1 home-fade-in"
        style="--delay: 0ms"
      />
      <ActionCard
        to="/documents"
        :title="$t('views.home.cards.documents.title')"
        :description="$t('views.home.cards.documents.description')"
        class="home-fade-in"
        style="--delay: 80ms"
      >
        <template #icon>
          <NewspaperIcon class="h-6 w-6" />
        </template>
      </ActionCard>
      <ActionCard
        to="/documents/history"
        :title="$t('views.home.cards.history.title')"
        :description="$t('views.home.cards.history.description')"
        class="home-fade-in"
        style="--delay: 160ms"
      >
        <template #icon>
          <ClockIcon class="h-6 w-6" />
        </template>
      </ActionCard>
    </div>
  </div>
</template>

<style scoped>
.home-fade-in {
  animation: home-fade 0.45s ease-out both;
  animation-delay: var(--delay, 0ms);
}

@keyframes home-fade {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-fade-in {
    animation: none;
  }
}
</style>
