<script setup>
import { reactive, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import DocumentTabs from '@/components/manage/DocumentTabs.vue'
import UsersList from '@/components/manage/UsersList.vue'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const documentId = route.params.uuid

const FILTERS = ['all', 'assigned', 'unassigned']

function readSearchFromQuery(q) {
  return typeof q?.q === 'string' ? q.q : ''
}
function readFilterFromQuery(q) {
  const v = typeof q?.filter === 'string' ? q.filter : 'all'
  return FILTERS.includes(v) ? v : 'all'
}

const state = reactive({
  users: [],
  totalCount: 0,
  assignedCount: 0,
  isLoading: true,
  isRefetching: false,
  isError: false,
})

const searchQuery = ref(readSearchFromQuery(route.query))
const filter = ref(readFilterFromQuery(route.query))

let abortController = null
let searchDebounceTimer = null

function syncUrl() {
  const nextQuery = {}
  const q = searchQuery.value.trim()
  if (q) nextQuery.q = q
  if (filter.value && filter.value !== 'all') nextQuery.filter = filter.value

  const currentQ = route.query.q ?? null
  const currentF = route.query.filter ?? null
  const nextQ = nextQuery.q ?? null
  const nextF = nextQuery.filter ?? null
  if (currentQ === nextQ && currentF === nextF) return

  router.replace({
    name: 'manage_documents_users',
    params: { uuid: documentId },
    query: nextQuery,
  })
}

function buildUrl() {
  const params = new URLSearchParams()
  const q = searchQuery.value.trim()
  if (q) params.set('q', q)
  if (filter.value && filter.value !== 'all') params.set('filter', filter.value)
  const qs = params.toString()
  return `/api/manage/documents/${documentId}/users${qs ? `?${qs}` : ''}`
}

async function fetchUsers() {
  abortController?.abort()
  abortController = new AbortController()

  const isFirstLoad = state.isLoading
  if (!isFirstLoad) state.isRefetching = true

  try {
    state.isError = false
    const response = await axios.get(buildUrl(), {
      signal: abortController.signal,
    })
    state.users = response.data.data ?? []
    state.totalCount = response.data.meta?.total ?? state.users.length
    state.assignedCount = response.data.meta?.assigned ?? 0
  } catch (error) {
    if (axios.isCancel(error)) return
    state.isError = true
    console.error('Error fetching users', error)
  } finally {
    state.isLoading = false
    state.isRefetching = false
  }
}

onMounted(fetchUsers)

watch(searchQuery, () => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
  searchDebounceTimer = setTimeout(() => {
    syncUrl()
    fetchUsers()
  }, 300)
})

watch(filter, () => {
  syncUrl()
  fetchUsers()
})

watch(
  () => route.query,
  () => {
    const nextQ = readSearchFromQuery(route.query)
    const nextF = readFilterFromQuery(route.query)
    if (nextQ !== searchQuery.value) searchQuery.value = nextQ
    if (nextF !== filter.value) filter.value = nextF
  }
)

onBeforeUnmount(() => {
  abortController?.abort()
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
})

const onAssignmentToggled = (userId, assign) => {
  const user = state.users.find((u) => u.id === userId)
  if (user) {
    const wasAssigned = user.assign
    user.assign = assign
    if (assign && !wasAssigned) state.assignedCount++
    if (!assign && wasAssigned) state.assignedCount--
  }
}
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
    <DocumentTabs :uuid="documentId" />

    <h1
      class="mt-8 text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none"
    >
      {{ $t('views.manage_documents.users.title') }}
    </h1>
    <p class="mt-3 text-sm text-neutral-500">
      {{ $t('views.manage_documents.users.subtitle') }}
      <span
        v-if="!state.isLoading && !state.isError && state.totalCount > 0"
        class="ms-1.5 text-neutral-400"
      >
        ·
        <span class="ms-1 text-neutral-700 tabular-nums">
          {{
            $t('views.manage_documents.users.assigned_summary', {
              count: state.assignedCount,
              total: state.totalCount,
            })
          }}
        </span>
      </span>
    </p>

    <!-- Controls: search + filter chips -->
    <div
      v-if="!state.isLoading && !state.isError"
      class="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
    >
      <div class="relative w-full md:w-80">
        <MagnifyingGlassIcon
          class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none"
        />
        <input
          type="text"
          v-model="searchQuery"
          :placeholder="$t('views.manage_documents.users.search_placeholder')"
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

      <div
        class="inline-flex items-center rounded-full bg-white ring-1 ring-neutral-200 p-1 self-start md:self-auto"
        role="tablist"
      >
        <button
          v-for="opt in FILTERS"
          :key="opt"
          type="button"
          role="tab"
          :aria-selected="filter === opt"
          @click="filter = opt"
          :class="[
            'px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red/40',
            filter === opt
              ? 'bg-app-red text-white shadow-xs'
              : 'text-neutral-600 hover:text-neutral-900',
          ]"
        >
          {{ $t(`views.manage_documents.users.filters.${opt}`) }}
        </button>
      </div>
    </div>

    <div
      :class="[
        'mt-6 transition-opacity duration-200',
        state.isRefetching ? 'opacity-60' : '',
      ]"
    >
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <template v-else>
        <UsersList
          v-if="state.users.length"
          :users="state.users"
          :documentId="documentId"
          @assignment-toggled="onAssignmentToggled"
        />
        <EmptyDataScreen
          v-else
          :visible="true"
          :title="$t('views.manage_documents.users.empty_title')"
          :subtitle="$t('views.manage_documents.users.empty_subtitle')"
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
