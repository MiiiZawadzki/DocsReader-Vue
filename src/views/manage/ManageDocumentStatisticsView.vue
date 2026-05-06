<script setup>
import ChartArea from '@/components/ChartArea.vue'
import { useRoute } from 'vue-router'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import PieChart from '@/components/PieChart.vue'
import axios from 'axios'
import { onMounted, onBeforeUnmount, reactive } from 'vue'
import StatsArea from '@/components/StatsArea.vue'
import Bar from '@/components/manage/Bar.vue'
import { echo } from '@/echo'

const route = useRoute()
const documentId = route.params.uuid

const state = reactive({
  charts: [],
  stats: [],
  isLoading: true,
  isError: false,
  // Bumped on every read event. Folded into child :keys so StatsArea / PieChart
  // remount and re-fetch their numbers — they only fetch on mount.
  refreshToken: 0,
})

async function refresh() {
  const [statsData, chartsData] = await Promise.all([
    axios.get(`/api/statistics/manage/document/${documentId}/stats`),
    axios.get(`/api/statistics/manage/document/${documentId}/charts`),
  ])
  state.stats = statsData.data
  state.charts = chartsData.data
  state.refreshToken += 1
}

onMounted(async () => {
  try {
    await refresh()
  } catch (error) {
    state.isError = true
    console.error('Error fetching stats data', error)
  } finally {
    state.isLoading = false
  }
})

const channelName = `history.documents.${documentId}`
const echoInstance = echo()

if (echoInstance) {
  echoInstance.private(channelName).listen('.document.read', () => {
    refresh().catch((err) =>
      console.error('Failed to refresh stats after read event', err)
    )
  })
}

onBeforeUnmount(() => {
  if (echoInstance) {
    echoInstance.leave(channelName)
  }
})
</script>

<template>
  <div class="p-10">
    <Bar
      :title="$t('views.manage_documents_document_statistics.title')"
      :uuid="documentId"
      active="manage_documents_document_statistics"
    />

    <div class="grid gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <StatsArea
          v-if="!state.isLoading && !state.isError"
          v-for="stat in state.stats"
          :key="`${stat.name}-${state.refreshToken}`"
          :name="stat.name"
          :description="stat.description"
          :url="stat.url"
          :is-decimal="stat.isDecimal"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <ChartArea
          v-if="!state.isLoading && !state.isError"
          v-for="chart in state.charts"
          :key="`${chart.name}-${state.refreshToken}`"
          :name="chart.name"
          :description="chart.description"
        >
          <PieChart :url="chart.url" />
        </ChartArea>
      </div>
    </div>
  </div>
</template>
