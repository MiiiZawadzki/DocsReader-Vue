<script setup>
import ChartArea from '@/components/ChartArea.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import PieChart from '@/components/PieChart.vue'
import StatsArea from '@/components/StatsArea.vue'
import AppLink from '@/components/AppLink.vue'
import { ArrowLeftIcon, ClockIcon } from '@heroicons/vue/24/outline'
import axios from 'axios'
import { onMounted, reactive } from 'vue'

const state = reactive({
  charts: [],
  stats: [],
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const statsData = await axios.get('/api/statistics/user/stats')
    state.stats = statsData.data
    const chartsData = await axios.get('/api/statistics/user/charts')
    state.charts = chartsData.data
  } catch (error) {
    state.isError = true
    console.error('Error fetching charts data', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div>
    <!-- Hero -->
    <div
      class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <h1 class="text-5xl font-extralight tracking-tight text-neutral-900">
          {{ $t('views.user_statistics.title') }}
        </h1>
        <p class="mt-3 text-base text-neutral-600">
          {{ $t('views.user_statistics.subtitle') }}
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <AppLink :to="'/documents'">
          <ArrowLeftIcon class="h-4 w-4 me-2" />
          {{ $t('views.home.cards.documents.title') }}
        </AppLink>
        <AppLink :to="'/documents/history'">
          <ClockIcon class="h-4 w-4 me-2" />
          {{ $t('views.home.cards.history.title') }}
        </AppLink>
      </div>
    </div>

    <!-- Stats + charts -->
    <div class="mt-8">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />

      <template v-else>
        <section v-if="state.stats.length">
          <h2
            class="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-4"
          >
            {{ $t('views.user_statistics.sections.overview') }}
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <StatsArea
              v-for="stat in state.stats"
              :key="stat.name"
              :name="stat.name"
              :description="stat.description"
              :url="stat.url"
            />
          </div>
        </section>

        <section
          v-if="state.charts.length"
          :class="state.stats.length ? 'mt-10' : ''"
        >
          <h2
            class="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-4"
          >
            {{ $t('views.user_statistics.sections.breakdowns') }}
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ChartArea
              v-for="chart in state.charts"
              :key="chart.name"
              :name="chart.name"
              :description="chart.description"
            >
              <PieChart :url="chart.url" />
            </ChartArea>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>
