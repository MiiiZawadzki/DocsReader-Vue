<script setup>
import { reactive, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

import DocumentCard from '@/components/DocumentCard.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import AppLink from '@/components/AppLink.vue'
import {
  ArrowLeftIcon,
  ChartBarIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()

function readSearchFromQuery(q) {
  return typeof q?.q === 'string' ? q.q : ''
}

const state = reactive({
  documents: [],
  isLoading: true,
  isRefetching: false,
  isError: false,
})

const searchQuery = ref(readSearchFromQuery(route.query))

let abortController = null
let searchDebounceTimer = null

function syncUrl() {
  const nextQuery = {}
  const q = searchQuery.value.trim()
  if (q) nextQuery.q = q

  const currentQ = route.query.q ?? null
  const nextQ = nextQuery.q ?? null
  if (currentQ === nextQ) return

  router.replace({ path: '/documents/history', query: nextQuery })
}

function buildHistoryUrl() {
  const params = new URLSearchParams()
  const q = searchQuery.value.trim()
  if (q) params.set('q', q)
  const qs = params.toString()
  return `/api/documents/history${qs ? `?${qs}` : ''}`
}

async function fetchHistory() {
  abortController?.abort()
  abortController = new AbortController()

  const isFirstLoad = state.isLoading
  if (!isFirstLoad) state.isRefetching = true

  try {
    state.isError = false
    const url = buildHistoryUrl()
    const response = await axios.get(url, { signal: abortController.signal })
    state.documents = response.data.data ?? response.data.history ?? []
  } catch (error) {
    if (axios.isCancel(error)) return
    state.isError = true
    console.error('Error fetching history', error)
  } finally {
    state.isLoading = false
    state.isRefetching = false
  }
}

onMounted(fetchHistory)

watch(searchQuery, () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
  searchDebounceTimer = setTimeout(() => {
    syncUrl()
    fetchHistory()
  }, 300)
})

watch(
  () => route.query,
  () => {
    const next = readSearchFromQuery(route.query)
    if (next !== searchQuery.value) searchQuery.value = next
  }
)

onBeforeUnmount(() => {
  abortController?.abort()
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
})
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
    <!-- Hero -->
    <div
      class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <h1 class="text-5xl font-extralight tracking-tight text-neutral-900">
          {{ $t('views.history.title') }}
        </h1>
        <p class="mt-3 text-base text-neutral-600">
          {{ $t('views.history.subtitle') }}
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <AppLink :to="'/documents'">
          <ArrowLeftIcon class="h-4 w-4 me-2" />
          {{ $t('views.home.cards.documents.title') }}
        </AppLink>
        <AppLink :to="'/documents/statistics'">
          <ChartBarIcon class="h-4 w-4 me-2" />
          {{ $t('views.home.cards.statistics.title') }}
        </AppLink>
      </div>
    </div>

    <!-- Search -->
    <div
      v-if="!state.isLoading && !state.isError"
      class="mt-8 flex md:justify-end"
    >
      <div class="relative w-full md:w-80">
        <MagnifyingGlassIcon
          class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none"
        />
        <input
          type="text"
          v-model="searchQuery"
          :placeholder="$t('views.history.search_placeholder')"
          class="w-full bg-white ring-1 ring-neutral-200 rounded-full pl-10 pr-9 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden focus:ring-2 focus:ring-app-red/40 transition"
        />
        <span
          v-if="state.isRefetching"
          aria-hidden="true"
          class="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-neutral-200 border-t-app-red animate-spin"
        ></span>
        <button
          v-else-if="searchQuery"
          type="button"
          @click="searchQuery = ''"
          aria-label="Clear search"
          class="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded-full text-neutral-400 hover:text-app-red hover:bg-app-red/10 transition-colors"
        >
          <XMarkIcon class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <!-- Document grid -->
    <div
      :class="[
        'mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 transition-opacity duration-200',
        state.isRefetching ? 'opacity-60' : '',
      ]"
    >
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <EmptyDataScreen
        v-else-if="state.documents.length === 0"
        :visible="true"
      />
      <DocumentCard
        v-for="document in state.documents"
        :key="document.id"
        :document="document"
        :clickable="false"
      />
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
