import { ref, computed, watch, onUnmounted } from 'vue'
import axios from 'axios'
import { ulid } from 'ulid'

// Reading time is sampled every second, so the page countdown moves with the time that's actually credited
const SAMPLE_INTERVAL_MS = 1000
// ...and sent as a tick once it reaches 5s on one page, or sooner when the page changes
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
  // Mirror of server-side document_page_progress for user, incremented locally every sampled second. Drives the page
  // countdown and canConfirm without a server round-trip
  const pageActiveSeconds = ref(new Map())
  const isStarted = ref(false)

  let sampleTimer = null
  let flushTimer = null
  let buffer = []
  let inFlightFlush = null
  // Reading time on one page that hasn't been turned into a tick yet
  let pending = null

  // Pages that haven't had the minimum reading time yet, by the same rule the server applies on confirm
  const pagesNeedingTime = computed(() => {
    const total = totalPagesRef.value
    if (!total || total < 1 || !minSecondsPerPage.value) return []
    const pages = []
    for (let p = 1; p <= total; p++) {
      if ((pageActiveSeconds.value.get(p) ?? 0) < minSecondsPerPage.value) pages.push(p)
    }
    return pages
  })

  const canConfirm = computed(() => {
    const total = totalPagesRef.value
    if (!total || total < 1) return false
    return pagesNeedingTime.value.length === 0
  })

  const isCountable = () =>
    typeof document !== 'undefined' &&
    document.visibilityState === 'visible' &&
    document.hasFocus()

  const commitPending = () => {
    if (pending && pending.ms > 0 && buffer.length < MAX_BUFFER_TICKS) {
      buffer.push({
        clientEventId: ulid(),
        pageNumber: pending.page,
        activeMs: pending.ms,
        occurredAt: new Date().toISOString(),
      })
    }
    pending = null
  }

  const sample = () => {
    if (!isStarted.value || !isCountable()) return
    const page = currentPageRef.value
    if (!page || page < 1) return

    if (pending && pending.page !== page) commitPending()
    pending = pending ?? { page, ms: 0 }
    pending.ms += SAMPLE_INTERVAL_MS

    const next = new Map(pageActiveSeconds.value)
    next.set(page, (next.get(page) ?? 0) + SAMPLE_INTERVAL_MS / 1000)
    pageActiveSeconds.value = next

    if (pending.ms >= TICK_INTERVAL_MS) commitPending()
  }

  const flush = async () => {
    if (!sessionUuid.value || buffer.length === 0) return
    if (inFlightFlush) return inFlightFlush

    const batch = buffer
    buffer = []

    inFlightFlush = axios
      .post(`/api/reading-sessions/${sessionUuid.value}/ticks`, { ticks: batch })
      .catch(() => {
        // Re-queue at the head so retries are ordered. Drop overflow
        buffer = [...batch, ...buffer].slice(0, MAX_BUFFER_TICKS)
      })
      .finally(() => {
        inFlightFlush = null
      })

    return inFlightFlush
  }

  // Get everything recorded so far to the server, including ticks buffered while another flush was in flight
  const flushAll = async () => {
    commitPending()
    if (inFlightFlush) await inFlightFlush
    await flush()
  }

  const onVisibilityChange = () => {
    if (!isCountable()) {
      // Pause counting and flush what we have so the server-side progress catches up before the user closes the tab
      flush()
    }
  }

  // The page is going away: one beacon ends the session and carries whatever is still buffered, so the
  // last ticks can't race a separate end request. It doesn't wait for an in-flight flush
  const endWithBeacon = () => {
    if (!sessionUuid.value) return
    commitPending()
    const ticks = buffer
    buffer = []
    sendBeacon(`/api/reading-sessions/${sessionUuid.value}/end`, ticks.length ? { ticks } : undefined)
  }

  watch(currentPageRef, (page, prev) => {
    // Close the previous page's tick and flush at once, so the server's last_page advances right after the user navigates
    if (page !== prev) {
      commitPending()
      flush()
    }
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

      sampleTimer = setInterval(sample, SAMPLE_INTERVAL_MS)

      flushTimer = setInterval(() => {
        if (buffer.length >= FLUSH_BUFFER_THRESHOLD) flush()
        else if (buffer.length > 0) flush()
      }, FLUSH_INTERVAL_MS)

      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', onVisibilityChange)
      }
      if (typeof window !== 'undefined') {
        window.addEventListener('beforeunload', endWithBeacon)
        window.addEventListener('pagehide', endWithBeacon)
      }
    } catch (e) {
      // If session start fails the viewer still works — confirm just falls back to legacy behavior, gated by the backward-compat branch in the backend.
      sessionUuid.value = null
    }
  }

  const stop = () => {
    if (sampleTimer) clearInterval(sampleTimer)
    if (flushTimer) clearInterval(flushTimer)
    sampleTimer = null
    flushTimer = null
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', endWithBeacon)
      window.removeEventListener('pagehide', endWithBeacon)
    }
    endWithBeacon()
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
    isStarted,
    pagesNeedingTime,
    canConfirm,
    flushAll,
  }
}
