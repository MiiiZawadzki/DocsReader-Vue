<script setup>
import ChartArea from '@/components/ChartArea.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import PieChart from '@/components/PieChart.vue'
import axios from 'axios'
import { onMounted, reactive } from 'vue'
import StatsArea from '@/components/StatsArea.vue'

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
  <div class="p-10">
    <h1 class="text-5xl font-extralight">
      {{ $t('views.manage_statistics.title') }}
    </h1>

    <div class="mt-10 grid gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <StatsArea
          v-if="!state.isLoading && !state.isError"
          v-for="stat in state.stats"
          :key="stat.name"
          :name="stat.name"
          :description="stat.description"
          :url="stat.url"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ChartArea
          v-if="!state.isLoading && !state.isError"
          v-for="chart in state.charts"
          :key="chart.name"
          :name="chart.name"
          :description="chart.description"
        >
          <PieChart :url="chart.url" />
        </ChartArea>
      </div>
    </div>
  </div>
</template>
