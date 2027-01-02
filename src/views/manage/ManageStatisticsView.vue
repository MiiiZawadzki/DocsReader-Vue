<script setup>
import { onMounted, reactive } from 'vue'
import axios from 'axios'

import ChartArea from '@/components/ChartArea.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import PieChart from '@/components/PieChart.vue'
import StatsArea from '@/components/StatsArea.vue'
import AppLink from '@/components/AppLink.vue'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'

const state = reactive({
  charts: [],
  stats: [],
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const statsData = await axios.get('/api/statistics/manage/stats')
    state.stats = statsData.data
    const chartsData = await axios.get('/api/statistics/manage/charts')
    state.charts = chartsData.data
  } catch (error) {
    state.isError = true
    console.error('Error fetching stats data', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div>
    <!-- Hero -->
    <div>
      <h1 class="text-5xl font-extralight tracking-tight text-neutral-900">
        {{ $t('views.manage_statistics.title') }}
      </h1>
      <div class="mt-5 -ml-3">
        <AppLink :to="'/manage/documents'">
          <ArrowLeftIcon class="h-4 w-4 me-2" />
          {{ $t('menu.items.manage_documents') }}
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
