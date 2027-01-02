<script setup>
import { computed, onMounted, reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import axios from 'axios'

const props = defineProps({
  documentUuid: { type: String, required: true },
  refreshToken: { type: Number, default: 0 },
})

const { locale } = useI18n()

const state = reactive({
  summary: null,
  heatmap: { pages: [], total_pages: null, min_seconds_per_page: 0 },
  sessions: { data: [], meta: { current_page: 1, last_page: 1, per_page: 20, total: 0 } },
  isLoading: true,
  isError: false,
})

const heatmapMaxSeconds = computed(() => {
  const max = state.heatmap.pages.reduce((m, p) => Math.max(m, p.avg_seconds), 0)
  return Math.max(max, state.heatmap.min_seconds_per_page || 0, 1)
})

function formatSeconds(s) {
  if (!s) return '0s'
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  const rem = s % 60
  return rem ? `${m}m ${rem}s` : `${m}m`
}

function formatPercent(ratio) {
  return `${Math.round((ratio || 0) * 100)}%`
}

function parseDate(iso) {
  if (!iso) return null
  const d = new Date(iso)
  return isNaN(d.getTime()) ? null : d
}

function formatDateTime(iso) {
  const d = parseDate(iso)
  if (!d) return ''
  const now = new Date()
  const sameYear = d.getFullYear() === now.getFullYear()
  return new Intl.DateTimeFormat(locale.value, {
    month: 'short',
    day: 'numeric',
    year: sameYear ? undefined : 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

const RTF_UNITS = [
  { unit: 'second', ms: 1000, threshold: 60 },
  { unit: 'minute', ms: 60_000, threshold: 60 },
  { unit: 'hour', ms: 3_600_000, threshold: 24 },
  { unit: 'day', ms: 86_400_000, threshold: 7 },
]

function formatRelative(iso) {
  const d = parseDate(iso)
  if (!d) return ''
  const diffMs = d.getTime() - Date.now()
  const abs = Math.abs(diffMs)
  if (abs < 30_000) {
    return new Intl.RelativeTimeFormat(locale.value, { numeric: 'auto' }).format(0, 'second')
  }
  const rtf = new Intl.RelativeTimeFormat(locale.value, { numeric: 'auto' })
  for (const { unit, ms, threshold } of RTF_UNITS) {
    const value = Math.round(diffMs / ms)
    if (Math.abs(value) < threshold) return rtf.format(value, unit)
  }
  // Fall back to absolute date for anything older than a week.
  return formatDateTime(iso)
}

function initials(name) {
  if (!name || typeof name !== 'string') return '·'
  const parts = name.trim().split(/\s+/).slice(0, 2)
  const result = parts.map(p => p.charAt(0).toUpperCase()).join('')
  return result || '·'
}

async function loadAll(page = 1) {
  state.isLoading = true
  state.isError = false
  try {
    const base = `/api/statistics/manage/document/${props.documentUuid}/engagement`
    const [summaryRes, heatmapRes, sessionsRes] = await Promise.all([
      axios.get(`${base}/summary`),
      axios.get(`${base}/heatmap`),
      axios.get(`${base}/sessions`, { params: { page, per_page: 20 } }),
    ])
    state.summary = summaryRes.data.data
    state.heatmap = heatmapRes.data.data
    state.sessions = sessionsRes.data
  } catch (e) {
    state.isError = true
  } finally {
    state.isLoading = false
  }
}

async function changePage(page) {
  if (page < 1 || page > state.sessions.meta.last_page) return
  try {
    const res = await axios.get(
      `/api/statistics/manage/document/${props.documentUuid}/engagement/sessions`,
      { params: { page, per_page: 20 } },
    )
    state.sessions = res.data
  } catch (e) {
    state.isError = true
  }
}

watch(() => props.refreshToken, () => loadAll(state.sessions.meta.current_page || 1))

onMounted(() => loadAll())
</script>

<template>
  <section class="mt-10">
    <h2 class="text-xl md:text-2xl font-light tracking-tight text-neutral-900">
      {{ $t('views.engagement.title') }}
    </h2>
    <p class="mt-2 text-sm text-neutral-500">
      {{ $t('views.engagement.subtitle') }}
    </p>

    <div v-if="state.isLoading" class="mt-6 text-sm text-neutral-500">
      {{ $t('screens.loading.title') }}
    </div>
    <div v-else-if="state.isError" class="mt-6 text-sm text-app-red">
      {{ $t('screens.error.title') }}
    </div>

    <template v-else-if="state.summary">
      <div class="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="rounded-2xl bg-white ring-1 ring-neutral-200 p-5">
          <p class="text-xs uppercase tracking-wide text-neutral-500">
            {{ $t('views.engagement.cards.sessions') }}
          </p>
          <p class="mt-2 text-2xl font-light tabular-nums text-neutral-900">
            {{ state.summary.total_sessions }}
          </p>
        </div>
        <div class="rounded-2xl bg-white ring-1 ring-neutral-200 p-5">
          <p class="text-xs uppercase tracking-wide text-neutral-500">
            {{ $t('views.engagement.cards.avg_time') }}
          </p>
          <p class="mt-2 text-2xl font-light tabular-nums text-neutral-900">
            {{ formatSeconds(state.summary.avg_total_seconds) }}
          </p>
        </div>
        <div class="rounded-2xl bg-white ring-1 ring-neutral-200 p-5">
          <p class="text-xs uppercase tracking-wide text-neutral-500">
            {{ $t('views.engagement.cards.completion') }}
          </p>
          <p class="mt-2 text-2xl font-light tabular-nums text-neutral-900">
            {{ formatPercent(state.summary.completion_rate) }}
          </p>
        </div>
        <div class="rounded-2xl bg-white ring-1 ring-neutral-200 p-5">
          <p class="text-xs uppercase tracking-wide text-neutral-500">
            {{ $t('views.engagement.cards.skim_rate') }}
          </p>
          <p class="mt-2 text-2xl font-light tabular-nums text-neutral-900">
            {{ formatPercent(state.summary.skim_rate) }}
          </p>
        </div>
      </div>

      <div class="mt-8 rounded-2xl bg-white ring-1 ring-neutral-200 p-5">
        <div class="flex items-baseline justify-between">
          <h3 class="text-sm font-semibold text-neutral-900">
            {{ $t('views.engagement.heatmap.title') }}
          </h3>
          <span
            v-if="state.heatmap.min_seconds_per_page"
            class="text-xs text-neutral-500 tabular-nums"
          >
            {{
              $t('views.engagement.heatmap.threshold', {
                seconds: state.heatmap.min_seconds_per_page,
              })
            }}
          </span>
        </div>
        <div v-if="state.heatmap.pages.length === 0" class="mt-4 text-sm text-neutral-500">
          {{ $t('screens.chartEmpty.title') }}
        </div>
        <div v-else class="mt-4 space-y-2">
          <div
            v-for="row in state.heatmap.pages"
            :key="row.page_number"
            class="flex items-center gap-3"
          >
            <span class="text-xs text-neutral-600 tabular-nums w-20 shrink-0">
              {{ $t('views.engagement.heatmap.page_label', { n: row.page_number }) }}
            </span>
            <div class="flex-1 h-2 bg-neutral-100 rounded-sm">
              <div
                class="h-full rounded-sm"
                :class="
                  state.heatmap.min_seconds_per_page &&
                  row.avg_seconds < state.heatmap.min_seconds_per_page
                    ? 'bg-app-red/70'
                    : 'bg-emerald-500/80'
                "
                :style="{
                  width: Math.min(100, Math.round((row.avg_seconds / heatmapMaxSeconds) * 100)) + '%',
                }"
              ></div>
            </div>
            <span class="text-xs text-neutral-700 tabular-nums w-20 text-right">
              {{ formatSeconds(row.avg_seconds) }}
            </span>
            <span class="text-[10px] text-neutral-500 tabular-nums w-16 text-right">
              {{ $t('views.engagement.heatmap.viewers', { n: row.viewer_count }) }}
            </span>
          </div>
        </div>
      </div>

      <div class="mt-8 rounded-2xl bg-white ring-1 ring-neutral-200 overflow-hidden">
        <div class="flex items-baseline justify-between px-5 py-4 border-b border-neutral-200">
          <h3 class="text-sm font-semibold text-neutral-900">
            {{ $t('views.engagement.sessions.title') }}
          </h3>
          <span
            v-if="state.sessions.meta.total"
            class="text-xs text-neutral-500 tabular-nums"
          >
            {{ $t('views.engagement.sessions.total_label', { n: state.sessions.meta.total }) }}
          </span>
        </div>

        <ul
          v-if="state.sessions.data.length > 0"
          class="divide-y divide-neutral-100"
        >
          <li
            v-for="row in state.sessions.data"
            :key="row.session_uuid"
            class="flex items-center gap-4 px-5 py-4 hover:bg-neutral-50/60 transition"
          >
            <div
              class="h-10 w-10 shrink-0 rounded-full bg-neutral-100 ring-1 ring-neutral-200 flex items-center justify-center text-xs font-semibold text-neutral-600"
              aria-hidden="true"
            >
              {{ initials(row.user_name) }}
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <p class="text-sm font-medium text-neutral-900 truncate">
                  {{ row.user_name || $t('views.engagement.sessions.unknown_user') }}
                </p>
                <span
                  v-if="row.confirmed_at"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 ring-1 ring-emerald-200 text-[10px] font-medium text-emerald-700"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                  {{ $t('views.engagement.sessions.status_confirmed') }}
                </span>
                <span
                  v-else-if="row.ended_at || row.user_has_confirmed"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-600"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
                  {{ $t('views.engagement.sessions.status_ended') }}
                </span>
                <span
                  v-else
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-neutral-100 text-[10px] font-medium text-neutral-600"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-neutral-400"></span>
                  {{ $t('views.engagement.sessions.status_reading') }}
                </span>
              </div>
              <p class="mt-1 text-xs text-neutral-500 tabular-nums">
                <span>
                  {{
                    $t('views.engagement.sessions.meta_started', {
                      date: formatDateTime(row.started_at),
                    })
                  }}
                </span>
                <span class="mx-1.5 text-neutral-300">·</span>
                <span>
                  {{
                    $t('views.engagement.sessions.meta_active', {
                      time: formatSeconds(row.total_active_seconds),
                    })
                  }}
                </span>
                <span class="mx-1.5 text-neutral-300">·</span>
                <span>
                  {{
                    state.heatmap.total_pages
                      ? $t('views.engagement.sessions.meta_furthest_page', {
                          page: row.furthest_page,
                          total: state.heatmap.total_pages,
                        })
                      : $t('views.engagement.sessions.meta_furthest_page_no_total', {
                          page: row.furthest_page,
                        })
                  }}
                </span>
              </p>
            </div>

            <div class="text-right text-xs shrink-0 hidden sm:block">
              <p
                v-if="row.confirmed_at"
                class="text-emerald-700"
              >
                {{
                  $t('views.engagement.sessions.confirmed_at_rel', {
                    when: formatRelative(row.confirmed_at),
                  })
                }}
              </p>
              <p
                v-else-if="row.last_tick_at"
                class="text-neutral-500"
              >
                {{
                  $t('views.engagement.sessions.last_active_rel', {
                    when: formatRelative(row.last_tick_at),
                  })
                }}
              </p>
            </div>
          </li>
        </ul>

        <div
          v-else
          class="px-5 py-10 text-center text-sm text-neutral-500"
        >
          {{ $t('views.engagement.sessions.empty') }}
        </div>

        <div
          v-if="state.sessions.meta.last_page > 1"
          class="flex items-center justify-between px-5 py-3 border-t border-neutral-200 text-xs text-neutral-500"
        >
          <span class="tabular-nums">
            {{
              $t('views.engagement.sessions.page_label', {
                current: state.sessions.meta.current_page,
                last: state.sessions.meta.last_page,
              })
            }}
          </span>
          <div class="flex gap-1">
            <button
              type="button"
              class="px-2.5 py-1 rounded-md hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
              :disabled="state.sessions.meta.current_page <= 1"
              @click="changePage(state.sessions.meta.current_page - 1)"
            >
              ← {{ $t('views.engagement.sessions.prev') }}
            </button>
            <button
              type="button"
              class="px-2.5 py-1 rounded-md hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent transition"
              :disabled="state.sessions.meta.current_page >= state.sessions.meta.last_page"
              @click="changePage(state.sessions.meta.current_page + 1)"
            >
              {{ $t('views.engagement.sessions.next') }} →
            </button>
          </div>
        </div>
      </div>
    </template>
  </section>
</template>
