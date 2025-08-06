<script setup>
import ChartArea from '@/components/ChartArea.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import PieChart from '@/components/PieChart.vue'
import axios from 'axios'
import { onMounted, reactive } from 'vue'

const state = reactive({
  charts: [],
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get('/api/statistics/user/charts')
    state.charts = response.data
  } catch (error) {
    state.isError = true
    console.error('Error fetching charts data', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="p-10">
    <h1 class="text-5xl font-extralight">
      {{ $t('views.user_statistics.title') }}
    </h1>

    <div class="mt-10 grid grid-cols-auto xl:grid-cols-2 gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <ChartArea
        v-else
        v-for="chart in state.charts"
        :key="chart.name"
        :name="chart.name"
        :description="chart.description"
      >
        <PieChart :url="chart.url" />
      </ChartArea>
    </div>
  </div>
</template>
