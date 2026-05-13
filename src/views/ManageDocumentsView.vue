<script setup>
import { reactive, ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

import DocumentManagementCard from '@/components/manage/DocumentManagementCard.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import AppLink from '@/components/AppLink.vue'
import {
  PlusIcon,
  ChartPieIcon,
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

  router.replace({ path: '/manage/documents', query: nextQuery })
}

function buildUrl() {
  const params = new URLSearchParams()
  const q = searchQuery.value.trim()
  if (q) params.set('q', q)
  const qs = params.toString()
  return `/api/manage/documents${qs ? `?${qs}` : ''}`
}

async function fetchDocuments() {
  abortController?.abort()
  abortController = new AbortController()

  const isFirstLoad = state.isLoading
  if (!isFirstLoad) state.isRefetching = true

  try {
    state.isError = false
    const url = buildUrl()
    const response = await axios.get(url, { signal: abortController.signal })
    state.documents = response.data.data ?? response.data.documents ?? []
  } catch (error) {
    if (axios.isCancel(error)) return
    state.isError = true
    console.error('Error fetching managed documents', error)
  } finally {
    state.isLoading = false
    state.isRefetching = false
  }
}

onMounted(fetchDocuments)

watch(searchQuery, () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
  searchDebounceTimer = setTimeout(() => {
    syncUrl()
    fetchDocuments()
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

const stats = computed(() => ({
  documents: state.documents.length,
  authors: new Set(
    state.documents.map((d) => d.authorId).filter((id) => id != null)
  ).size,
}))

const isUnsearched = computed(() => !searchQuery.value.trim())
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
    <!-- Hero -->
    <div>
      <h1 class="text-5xl font-extralight tracking-tight text-neutral-900">
        {{ $t('views.manage_documents.title') }}
      </h1>
      <p
        v-if="
          !state.isLoading &&
          !state.isError &&
          isUnsearched &&
          state.documents.length > 0
        "
        class="mt-3 text-sm text-neutral-500"
      >
        <span class="font-medium text-neutral-900 tabular-nums">
          {{ stats.documents }}
        </span>
        {{ $t('views.manage_documents.stats.documents_label') }}
      </p>
    </div>

    <!-- Actions row -->
    <div
      v-if="!state.isLoading && !state.isError"
      class="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
    >
      <AppLink :to="'/manage/documents/statistics'">
        <ChartPieIcon class="h-4 w-4 me-2" />
        {{ $t('views.manage_documents.statistics_button') }}
      </AppLink>

      <div class="relative w-full md:w-80">
        <MagnifyingGlassIcon
          class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none"
        />
        <input
          type="text"
          v-model="searchQuery"
          :placeholder="$t('views.manage_documents.search_placeholder')"
          class="w-full bg-white ring-1 ring-neutral-200 rounded-full pl-10 pr-9 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-app-red/40 transition"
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

    <!-- Loading / error -->
    <div v-if="state.isLoading" class="mt-8">
      <LoadingScreen />
    </div>
    <div v-else-if="state.isError" class="mt-8">
      <ErrorScreen />
    </div>

    <!-- Card grid -->
    <div
      v-else
      :class="[
        'mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 transition-opacity duration-200',
        state.isRefetching ? 'opacity-60' : '',
      ]"
    >
      <RouterLink
        to="/manage/documents/create"
        class="group flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/40 ring-1 ring-dashed ring-neutral-300 text-neutral-500 transition duration-200 hover:ring-app-red hover:bg-app-red/5 hover:text-app-red hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red min-h-[12rem]"
      >
        <div
          class="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-app-red/10 text-app-red transition-colors group-hover:bg-app-red/15"
        >
          <PlusIcon class="h-5 w-5" />
        </div>
        <span class="text-sm font-medium">
          {{ $t('views.manage_documents.create_button') }}
        </span>
      </RouterLink>

      <DocumentManagementCard
        v-for="document in state.documents"
        :key="document.id"
        :document="document"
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
