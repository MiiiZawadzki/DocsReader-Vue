<script setup>
import { reactive, ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

import DocumentCard from '@/components/DocumentCard.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import AppLink from '@/components/AppLink.vue'
import PulsingDot from '@/components/PulsingDot.vue'
import {
  ClockIcon,
  ChartBarIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import { onDocumentAssignmentChanged } from '@/composables/useGlobalRealtime'

const route = useRoute()
const router = useRouter()

const VALID_MODES = ['all', 'unread', 'read']

function readModeFromRoute(r) {
  const param = r?.params?.status
  return VALID_MODES.includes(param) ? param : 'all'
}
function readSearchFromQuery(q) {
  return typeof q?.q === 'string' ? q.q : ''
}

const state = reactive({
  documents: [],
  isLoading: true,
  isRefetching: false,
  isError: false,
})

const apiCounts = ref(null)

const filterMode = ref(readModeFromRoute(route))
const searchQuery = ref(readSearchFromQuery(route.query))

let abortController = null
let searchDebounceTimer = null

function syncUrl() {
  const nextPath =
    filterMode.value === 'all' ? '/documents' : `/documents/${filterMode.value}`
  const nextQuery = {}
  const q = searchQuery.value.trim()
  if (q) nextQuery.q = q

  const currentPath = route.path
  const currentQ = route.query.q ?? null
  const nextQ = nextQuery.q ?? null
  if (currentPath === nextPath && currentQ === nextQ) return

  router.replace({ path: nextPath, query: nextQuery })
}

function buildDocumentsUrl() {
  const params = new URLSearchParams()
  if (filterMode.value !== 'all') params.set('status', filterMode.value)
  const q = searchQuery.value.trim()
  if (q) params.set('q', q)
  const qs = params.toString()
  return `/api/documents${qs ? `?${qs}` : ''}`
}

async function fetchDocuments() {
  abortController?.abort()
  abortController = new AbortController()

  const isFirstLoad = state.isLoading
  if (!isFirstLoad) state.isRefetching = true

  try {
    state.isError = false
    const url = buildDocumentsUrl()
    const response = await axios.get(url, { signal: abortController.signal })
    state.documents = response.data.data ?? response.data.documents ?? []
    apiCounts.value = response.data.counts ?? null
  } catch (error) {
    if (axios.isCancel(error)) return
    state.isError = true
    console.error('Error fetching documents', error)
  } finally {
    state.isLoading = false
    state.isRefetching = false
  }
}

onMounted(fetchDocuments)

watch(filterMode, () => {
  syncUrl()
  fetchDocuments()
})

// Search query refetches with a 300ms debounce so each keystroke doesn't
// fire a request. URL is updated on the same beat.
watch(searchQuery, () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
  searchDebounceTimer = setTimeout(() => {
    syncUrl()
    fetchDocuments()
  }, 300)
})

watch(
  () => [route.path, route.query],
  () => {
    const nextMode = readModeFromRoute(route)
    const nextSearch = readSearchFromQuery(route.query)
    if (nextMode !== filterMode.value) filterMode.value = nextMode
    if (nextSearch !== searchQuery.value) searchQuery.value = nextSearch
  }
)

const unsubscribe = onDocumentAssignmentChanged((payload) => {
  if (payload.assigned) {
    fetchDocuments()
  } else if (Array.isArray(state.documents)) {
    state.documents = state.documents.filter(
      (d) => d.id !== payload.documentUuid
    )
  }
})

onBeforeUnmount(() => {
  unsubscribe()
  abortController?.abort()
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
})

const localCounts = computed(() => ({
  all: state.documents.length,
  unread: state.documents.filter((d) => !d.status?.read).length,
  read: state.documents.filter((d) => d.status?.read).length,
}))

const segmentCounts = computed(() => apiCounts.value ?? null)

const unreadCount = computed(
  () => apiCounts.value?.unread ?? localCounts.value.unread
)

const isUnfilteredView = computed(
  () => filterMode.value === 'all' && !searchQuery.value.trim()
)

const featuredDocument = computed(() => {
  if (!isUnfilteredView.value) return null
  return state.documents.find((d) => !d.status?.read) || null
})

const remainingDocuments = computed(() => {
  if (!featuredDocument.value) return state.documents
  return state.documents.filter((d) => d.id !== featuredDocument.value.id)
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
          {{ $t('views.documents.title') }}
        </h1>
        <p
          v-if="
            !state.isLoading &&
            !state.isError &&
            filterMode === 'all' &&
            !searchQuery.trim()
          "
          class="mt-3 text-base text-neutral-600 min-h-6"
        >
          <template v-if="unreadCount === 0 && state.documents.length > 0">
            {{ $t('views.documents.stats.all_read') }} ✦
          </template>
          <template v-else-if="unreadCount > 0">
            <span
              class="inline-flex items-center gap-1.5 align-middle text-app-red font-medium"
            >
              <PulsingDot color="app-red" :size="2" />
              {{ $t('views.documents.stats.unread', { n: unreadCount }) }}
            </span>
          </template>
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <AppLink :to="'/documents/history'">
          <ClockIcon class="h-4 w-4 me-2" />
          {{ $t('views.home.cards.history.title') }}
        </AppLink>
        <AppLink :to="'/documents/statistics'">
          <ChartBarIcon class="h-4 w-4 me-2" />
          {{ $t('views.home.cards.statistics.title') }}
        </AppLink>
      </div>
    </div>

    <!-- Filter row -->
    <div
      v-if="!state.isLoading && !state.isError"
      class="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
    >
      <div
        class="inline-flex items-center bg-white ring-1 ring-neutral-200 rounded-full p-1 text-sm self-start"
      >
        <button
          v-for="seg in ['all', 'unread', 'read']"
          :key="seg"
          type="button"
          @click="filterMode = seg"
          :class="[
            'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition',
            filterMode === seg
              ? 'bg-neutral-900 text-white shadow-xs'
              : 'text-neutral-600 hover:text-app-red',
          ]"
        >
          <span>{{ $t(`views.documents.segments.${seg}`) }}</span>
          <span
            v-if="segmentCounts"
            :class="[
              'tabular-nums text-xs',
              filterMode === seg ? 'text-white/70' : 'text-neutral-400',
            ]"
            >{{ segmentCounts[seg] }}</span
          >
        </button>
      </div>

      <div class="relative md:w-80">
        <MagnifyingGlassIcon
          class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none"
        />
        <input
          type="text"
          v-model="searchQuery"
          :placeholder="$t('views.documents.search_placeholder')"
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

    <!-- Featured -->
    <div
      v-if="featuredDocument"
      :class="[
        'mt-8 transition-opacity duration-200',
        state.isRefetching ? 'opacity-60' : '',
      ]"
    >
      <DocumentCard :document="featuredDocument" :featured="true">
        <template #featured-label>{{
          $t('views.documents.featured_label')
        }}</template>
        <template #open-label>{{ $t('views.documents.open') }}</template>
      </DocumentCard>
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
        v-for="document in remainingDocuments"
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
