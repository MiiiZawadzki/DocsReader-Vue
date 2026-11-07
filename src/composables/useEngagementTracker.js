import { ref, computed, watch, onUnmounted } from 'vue'
import axios from 'axios'
import { ulid } from 'ulid'

const TICK_INTERVAL_MS = 5000
const FLUSH_INTERVAL_MS = 10000
const FLUSH_BUFFER_THRESHOLD = 6
// Server-side cap is 15s; staying well under means a stalled flush doesn't lose ticks to the cap when it finally drains
const MAX_BUFFER_TICKS = 100

// sendBeacon ignores axios' baseURL, so beacon URLs must point at the API host explicitly
const apiUrl = (path) => `${(import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')}${path}`

// text/plain is CORS-safelisted, so the cross-origin beacon goes out without a preflight. The API decodes it back to JSON
const sendBeacon = (path, payload) => {
  if (typeof navigator === 'undefined' || !navigator.sendBeacon) return
  try {
    const body = payload === undefined
      ? undefined
      : new Blob([JSON.stringify(payload)], { type: 'text/plain;charset=UTF-8' })
    navigator.sendBeacon(apiUrl(path), body)
  } catch (e) {
    // best-effort
  }
}

export function useEngagementTracker({ documentUuid, currentPageRef, totalPagesRef }) {
  const sessionUuid = ref(null)
  const resumePage = ref(1)
  const minSecondsPerPage = ref(0)
  // Mirror of server-side document_page_progress for user, incremented locally as ticks fire. Drives canConfirm without a server round-trip
  const pageActiveSeconds = ref(new Map())
  const isStarted = ref(false)

  let tickTimer = null
  let flushTimer = null
  let buffer = []
  let inFlightFlush = null

  const canConfirm = computed(() => {
    const total = totalPagesRef.value
    if (!total || total < 1) return false
    if (!minSecondsPerPage.value) return true
    for (let p = 1; p <= total; p++) {
      const seconds = pageActiveSeconds.value.get(p) ?? 0
      if (seconds < minSecondsPerPage.value) return false
    }
    return true
  })

  const isCountable = () =>
    typeof document !== 'undefined' &&
    document.visibilityState === 'visible' &&
    document.hasFocus()

  const pushTick = () => {
    if (!isStarted.value) return
    const page = currentPageRef.value
    if (!page || page < 1) return
    if (buffer.length >= MAX_BUFFER_TICKS) return

    buffer.push({
      clientEventId: ulid(),
      pageNumber: page,
      activeMs: TICK_INTERVAL_MS,
      occurredAt: new Date().toISOString(),
    })

    const seconds = TICK_INTERVAL_MS / 1000
    const next = new Map(pageActiveSeconds.value)
    next.set(page, (next.get(page) ?? 0) + seconds)
    pageActiveSeconds.value = next
  }

  const flush = async ({ keepalive = false } = {}) => {
    if (!sessionUuid.value || buffer.length === 0) return

    const url = `/api/reading-sessions/${sessionUuid.value}/ticks`

    // The page is going away, so don't wait for an in-flight request: send whatever is buffered now
    if (keepalive) {
      sendBeacon(url, { ticks: buffer })
      buffer = []
      return
    }

    if (inFlightFlush) return inFlightFlush

    const batch = buffer
    buffer = []

    inFlightFlush = axios
      .post(url, { ticks: batch })
      .catch(() => {
        // Re-queue at the head so retries are ordered. Drop overflow
        buffer = [...batch, ...buffer].slice(0, MAX_BUFFER_TICKS)
      })
      .finally(() => {
        inFlightFlush = null
      })

    return inFlightFlush
  }

  const onVisibilityChange = () => {
    if (!isCountable()) {
      // Pause counting and flush what we have so the server-side progress catches up before the user closes the tab
      flush()
    }
  }

  const onBeforeUnload = () => {
    flush({ keepalive: true })
    if (sessionUuid.value) sendBeacon(`/api/reading-sessions/${sessionUuid.value}/end`)
  }

  watch(currentPageRef, (page, prev) => {
    // Force an immediate flush so the server's last_page advances right after the user navigates
    if (page !== prev) flush()
  })

  const start = async () => {
    if (isStarted.value) return
    try {
      const response = await axios.post('/api/reading-sessions', {
        documentUuid,
      })
      const data = response.data?.data ?? {}
      sessionUuid.value = data.session_uuid ?? null
      resumePage.value = data.resume_page ?? 1
      minSecondsPerPage.value = data.min_seconds_per_page ?? 0
      // Seed local progress from prior server-side aggregates so resume sessions accurately reflect what's already been read.
      if (Array.isArray(data.page_progress)) {
        const seeded = new Map()
        for (const row of data.page_progress) {
          seeded.set(row.page_number, row.total_active_seconds)
        }
        pageActiveSeconds.value = seeded
      }
      if (!sessionUuid.value) return

      isStarted.value = true

      tickTimer = setInterval(() => {
        if (isCountable()) pushTick()
      }, TICK_INTERVAL_MS)

      flushTimer = setInterval(() => {
        if (buffer.length >= FLUSH_BUFFER_THRESHOLD) flush()
        else if (buffer.length > 0) flush()
      }, FLUSH_INTERVAL_MS)

      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', onVisibilityChange)
      }
      if (typeof window !== 'undefined') {
        window.addEventListener('beforeunload', onBeforeUnload)
        window.addEventListener('pagehide', onBeforeUnload)
      }
    } catch (e) {
      // If session start fails the viewer still works — confirm just falls back to legacy behavior, gated by the backward-compat branch in the backend.
      sessionUuid.value = null
    }
  }

  const stop = () => {
    if (tickTimer) clearInterval(tickTimer)
    if (flushTimer) clearInterval(flushTimer)
    tickTimer = null
    flushTimer = null
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', onBeforeUnload)
      window.removeEventListener('pagehide', onBeforeUnload)
    }
    flush({ keepalive: true })
    if (sessionUuid.value) sendBeacon(`/api/reading-sessions/${sessionUuid.value}/end`)
    isStarted.value = false
  }

  onUnmounted(stop)

  return {
    start,
    stop,
    sessionUuid,
    resumePage,
    minSecondsPerPage,
    pageActiveSeconds,
    canConfirm,
  }
}
