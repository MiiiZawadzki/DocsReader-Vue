<script setup>
import { reactive, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

import ChartArea from '@/components/ChartArea.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import PieChart from '@/components/PieChart.vue'
import StatsArea from '@/components/StatsArea.vue'
import DocumentTabs from '@/components/manage/DocumentTabs.vue'
import DocumentEngagementSection from '@/components/manage/DocumentEngagementSection.vue'
import { echo } from '@/echo'

const route = useRoute()
const documentId = route.params.uuid

const state = reactive({
  charts: [],
  stats: [],
  isLoading: true,
  isError: false,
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
  <div class="documents-bg min-h-full p-10 pt-16">
    <DocumentTabs :uuid="documentId" />

    <h1
      class="mt-8 text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none"
    >
      {{ $t('views.manage_documents_document_statistics.title') }}
    </h1>
    <p class="mt-3 text-sm text-neutral-500">
      {{ $t('views.manage_documents_document_statistics.subtitle') }}
    </p>

    <div class="mt-8">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <template v-else>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          <StatsArea
            v-for="stat in state.stats"
            :key="`${stat.name}-${state.refreshToken}`"
            :name="stat.name"
            :description="stat.description"
            :url="stat.url"
            :is-decimal="stat.isDecimal"
          />
        </div>
        <div class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          <ChartArea
            v-for="chart in state.charts"
            :key="`${chart.name}-${state.refreshToken}`"
            :name="chart.name"
            :description="chart.description"
          >
            <PieChart :url="chart.url" />
          </ChartArea>
        </div>
        <DocumentEngagementSection
          :document-uuid="documentId"
          :refresh-token="state.refreshToken"
        />
      </template>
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
