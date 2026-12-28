import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick, ref } from 'vue'
import axios from 'axios'
import { useEngagementTracker } from '../useEngagementTracker'

vi.mock('axios', () => ({ default: { post: vi.fn() } }))

const TICKS_URL = '/api/reading-sessions/session-1/ticks'

let wrapper
let currentPage
let hasFocus
let visibility

const mountTracker = async (session = {}, totalPages = 2) => {
  axios.post.mockResolvedValueOnce({
    data: { data: { session_uuid: 'session-1', min_seconds_per_page: 3, ...session } },
  })

  let tracker
  wrapper = mount({
    setup() {
      tracker = useEngagementTracker({
        documentUuid: 'document-1',
        currentPageRef: currentPage,
        totalPagesRef: ref(totalPages),
      })
      return () => null
    },
  })
  await tracker.start()
  return tracker
}

const read = (seconds) => vi.advanceTimersByTimeAsync(seconds * 1000)

const goToPage = async (page) => {
  currentPage.value = page
  await nextTick()
}

const sentBatches = () =>
  axios.post.mock.calls.filter(([url]) => url === TICKS_URL).map(([, body]) => body.ticks)

const summary = (ticks) => ticks.map(({ pageNumber, activeMs }) => [pageNumber, activeMs])

const readBlob = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(JSON.parse(reader.result))
    reader.onerror = reject
    reader.readAsText(blob)
  })

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubEnv('VITE_API_URL', 'https://api.example.com/')

  currentPage = ref(1)
  hasFocus = true
  visibility = 'visible'
  vi.spyOn(document, 'hasFocus').mockImplementation(() => hasFocus)
  vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility)

  navigator.sendBeacon = vi.fn(() => true)
  axios.post.mockReset()
  axios.post.mockResolvedValue({})
})

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  delete navigator.sendBeacon
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
  vi.useRealTimers()
})

describe('starting a session', () => {
  it('restores the resume page and earlier reading time', async () => {
    const tracker = await mountTracker({
      resume_page: 2,
      page_progress: [{ page_number: 1, total_active_seconds: 3 }],
    })

    expect(axios.post).toHaveBeenCalledWith('/api/reading-sessions', { documentUuid: 'document-1' })
    expect(tracker.resumePage.value).toBe(2)
    expect(tracker.pagesNeedingTime.value).toEqual([2])
  })

  it('does not count time when the session cannot be started', async () => {
    axios.post.mockRejectedValueOnce(new Error('offline'))
    const tracker = await mountTracker()

    await read(5)

    expect(tracker.isStarted.value).toBe(false)
    expect(tracker.pageActiveSeconds.value.size).toBe(0)
  })
})

describe('counting reading time', () => {
  it('credits the current page every second', async () => {
    const tracker = await mountTracker()

    await read(2)
    await goToPage(2)
    await read(1)

    expect([...tracker.pageActiveSeconds.value]).toEqual([[1, 2], [2, 1]])
  })

  it('pauses while the tab is hidden or out of focus', async () => {
    const tracker = await mountTracker()
    await read(1)

    visibility = 'hidden'
    await read(5)
    visibility = 'visible'
    hasFocus = false
    await read(5)
    expect(tracker.pageActiveSeconds.value.get(1)).toBe(1)

    hasFocus = true
    await read(1)
    expect(tracker.pageActiveSeconds.value.get(1)).toBe(2)
  })
})

describe('confirming', () => {
  it('is allowed only once every page has had the minimum time', async () => {
    const tracker = await mountTracker()

    await read(3)
    expect(tracker.pagesNeedingTime.value).toEqual([2])
    expect(tracker.canConfirm.value).toBe(false)

    await goToPage(2)
    await read(2)
    expect(tracker.canConfirm.value).toBe(false)

    await read(1)
    expect(tracker.canConfirm.value).toBe(true)
  })

  it('is not allowed while the page count is unknown', async () => {
    const tracker = await mountTracker({}, 0)

    expect(tracker.canConfirm.value).toBe(false)
  })

  it('is allowed at once when the document has no minimum time', async () => {
    const tracker = await mountTracker({ min_seconds_per_page: 0 })

    expect(tracker.canConfirm.value).toBe(true)
  })
})

describe('sending ticks', () => {
  it('sends the reading time every ten seconds', async () => {
    await mountTracker()

    await read(10)

    expect(sentBatches().map(summary)).toEqual([[[1, 5000], [1, 5000]]])
  })

  it('sends the time of the previous page as soon as the page changes', async () => {
    await mountTracker()

    await read(2)
    await goToPage(2)

    expect(sentBatches().map(summary)).toEqual([[[1, 2000]]])
  })

  it('sends a failed batch again with the same event ids', async () => {
    const tracker = await mountTracker()
    await read(2)

    axios.post.mockRejectedValueOnce(new Error('offline'))
    await tracker.flushAll()
    await tracker.flushAll()

    const [failed, retried] = sentBatches()
    expect(failed).toHaveLength(1)
    expect(retried).toEqual(failed)
  })

  it('waits for a running request, then sends what was recorded meanwhile', async () => {
    const tracker = await mountTracker()
    let finishFirst
    axios.post.mockReturnValueOnce(new Promise((resolve) => (finishFirst = resolve)))

    await read(2)
    await goToPage(2)
    await read(1)
    const flushed = tracker.flushAll()
    await nextTick()
    expect(sentBatches()).toHaveLength(1)

    finishFirst({})
    await flushed
    expect(sentBatches().map(summary)).toEqual([[[1, 2000]], [[2, 1000]]])
  })
})

describe('leaving the page', () => {
  it('ends the session with one beacon that carries the last seconds', async () => {
    await mountTracker()
    await read(2)

    window.dispatchEvent(new Event('pagehide'))

    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1)
    const [url, body] = navigator.sendBeacon.mock.calls[0]
    expect(url).toBe('https://api.example.com/api/reading-sessions/session-1/end')
    // Any other type would need a CORS preflight, which a beacon can't make while the page unloads
    expect(body.type).toBe('text/plain;charset=utf-8')

    vi.useRealTimers()
    expect(summary((await readBlob(body)).ticks)).toEqual([[1, 2000]])
  })

  it('stops counting and ends the session when the viewer is closed', async () => {
    const tracker = await mountTracker()
    await read(1)

    wrapper.unmount()
    await read(5)

    expect(navigator.sendBeacon).toHaveBeenCalledTimes(1)
    expect(tracker.pageActiveSeconds.value.get(1)).toBe(1)
  })
})
