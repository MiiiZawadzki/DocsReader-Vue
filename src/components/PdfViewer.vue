<script setup>
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassPlusIcon,
  MagnifyingGlassMinusIcon,
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon,
} from '@heroicons/vue/24/outline'
import { onMounted, ref, onUnmounted, computed, watch } from 'vue'
import { usePdf } from '@/composables/usePdf'
import { useEngagementTracker } from '@/composables/useEngagementTracker'
import ErrorScreen from '@/components/ErrorScreen.vue'
import ConfirmSection from './pdf/ConfirmSection.vue'
import Tooltip from '@/components/Tooltip.vue'
import axios from 'axios'

const { loadPdf, renderPage } = usePdf()
const props = defineProps({
  pdf: Object,
})

const emit = defineEmits(['reload-pdf'])

const actualPage = ref(1)
const totalPageNumber = ref(null)
const nextPageDelay = ref(null)
const requiresConfirmation = ref(false)
const declaration = ref('')
const isRead = ref(false)
const readDate = ref(null)
const certificateId = ref(null)
const engagementBlocker = ref(null)

const tracker = useEngagementTracker({
  documentUuid: props.pdf?.id,
  currentPageRef: actualPage,
  totalPagesRef: totalPageNumber,
})

// Latches once the user has reached the last page. Stays true if they navigate
// back — without this, fixing a 422-flagged page would re-disable the button
// and force them to walk back to the end again.
const hasReachedEnd = ref(false)
watch([actualPage, totalPageNumber], ([page, total]) => {
  if (total && page >= total) hasReachedEnd.value = true
})

const isConfirming = ref(false)

// Mirrors the server's reading rule, so the button only enables once the confirmation can go through
const confirmButtonDisabled = computed(() => {
  if (isRead.value || isConfirming.value) return true
  return !hasReachedEnd.value || !tracker.canConfirm.value
})

// Once at the end, say up front which pages still need time instead of waiting for the server to refuse
const confirmBlocker = computed(() => {
  if (engagementBlocker.value) return engagementBlocker.value
  if (!hasReachedEnd.value || isRead.value || tracker.canConfirm.value) return null
  return {
    missingPages: tracker.pagesNeedingTime.value,
    minSeconds: tracker.minSecondsPerPage.value,
    message: null,
  }
})

const BASE_SCALE = 1.5
const scale = ref(1)
const ZOOM_MIN = 0.25
const ZOOM_MAX = 2.5
const ZOOM_STEP = 0.25

const isFullscreen = ref(false)
const cardRef = ref(null)
const canvasContainerRef = ref(null)
const isPanning = ref(false)
let panState = null

let intervalId = null
let pdf = null
let canvas = null
let isError = ref(false)

const progress = computed(() => {
  if (!totalPageNumber.value) return 0
  return Math.round((actualPage.value / totalPageNumber.value) * 100)
})

const zoomPercent = computed(() => Math.round(scale.value * 100))

const startButtonDelay = () => {
  if (!isRead.value) {
    intervalId = setInterval(() => {
      if (nextPageDelay.value > 0) {
        nextPageDelay.value--
      } else {
        clearInterval(intervalId)
      }
    }, 1000)
  } else {
    nextPageDelay.value = 0
  }
}

const rerender = async () => {
  await renderPage(pdf, actualPage.value, canvas, scale.value * BASE_SCALE)
}

onMounted(async () => {
  try {
    canvas = document.getElementById('the-canvas')
    pdf = await loadPdf(props.pdf.fileUrl)
    nextPageDelay.value = props.pdf.delay
    declaration.value = props.pdf.declaration
    requiresConfirmation.value = props.pdf.requiresConfirmation
    totalPageNumber.value = pdf.numPages
    isRead.value = props.pdf.isRead
    readDate.value = props.pdf.readDate
    certificateId.value = props.pdf.certificateId ?? null

    if (!isRead.value) {
      await tracker.start()
      const resume = Math.min(
        Math.max(1, tracker.resumePage.value || 1),
        totalPageNumber.value || 1
      )
      if (resume !== actualPage.value) {
        actualPage.value = resume
      }
    }

    startButtonDelay()
    await rerender()
  } catch (error) {
    isError.value = true
  }
  document.addEventListener('fullscreenchange', handleFullscreenChange)
  window.addEventListener('mousemove', onPan)
  window.addEventListener('mouseup', endPan)
})

onUnmounted(() => {
  clearInterval(intervalId)
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
  window.removeEventListener('mousemove', onPan)
  window.removeEventListener('mouseup', endPan)
})

function handleFullscreenChange() {
  isFullscreen.value = !!document.fullscreenElement
}

async function nextPage() {
  if (actualPage.value < totalPageNumber.value && nextPageDelay.value <= 0) {
    actualPage.value++
    clearInterval(intervalId)
    nextPageDelay.value = props.pdf.delay
    startButtonDelay()
    await rerender()
  }
}

async function prevPage() {
  if (actualPage.value > 1) {
    actualPage.value--
    clearInterval(intervalId)
    nextPageDelay.value = 0
    await rerender()
  }
}

async function zoomIn() {
  if (scale.value < ZOOM_MAX) {
    scale.value = Math.min(
      ZOOM_MAX,
      Math.round((scale.value + ZOOM_STEP) * 100) / 100
    )
    await rerender()
  }
}

async function zoomOut() {
  if (scale.value > ZOOM_MIN) {
    scale.value = Math.max(
      ZOOM_MIN,
      Math.round((scale.value - ZOOM_STEP) * 100) / 100
    )
    await rerender()
  }
}

async function resetZoom() {
  if (scale.value === 1) return
  scale.value = 1
  await rerender()
}

function toggleFullscreen() {
  if (!document.fullscreenElement && cardRef.value) {
    cardRef.value.requestFullscreen?.()
  } else {
    document.exitFullscreen?.()
  }
}

function startPan(e) {
  if (!canvasContainerRef.value) return
  // Only start pan with primary mouse button
  if (e.button !== undefined && e.button !== 0) return
  isPanning.value = true
  panState = {
    startX: e.clientX,
    startY: e.clientY,
    scrollLeft: canvasContainerRef.value.scrollLeft,
    scrollTop: canvasContainerRef.value.scrollTop,
  }
  e.preventDefault()
}

function onPan(e) {
  if (!isPanning.value || !panState || !canvasContainerRef.value) return
  const dx = e.clientX - panState.startX
  const dy = e.clientY - panState.startY
  canvasContainerRef.value.scrollLeft = panState.scrollLeft - dx
  canvasContainerRef.value.scrollTop = panState.scrollTop - dy
}

function endPan() {
  if (!isPanning.value) return
  isPanning.value = false
  panState = null
}

const confirmButtonClicked = async () => {
  if (isConfirming.value) return
  isConfirming.value = true
  try {
    engagementBlocker.value = null
    // Up to ~10s of reading is still buffered locally; the server judges the confirmation on what it has received
    await tracker.flushAll()
    const response = await axios.post(`/api/document-reads/${props.pdf.id}`, {
      session_uuid: tracker.sessionUuid.value,
    })
    certificateId.value = response.data?.certificateId ?? certificateId.value
    emit('reload-pdf')
  } catch (error) {
    const status = error?.response?.status
    const data = error?.response?.data
    if (status === 422 && Array.isArray(data?.missing_pages)) {
      engagementBlocker.value = {
        missingPages: data.missing_pages,
        minSeconds: data.min_seconds_per_page ?? 0,
        // Refusals that aren't about pages (unknown page count, outside the validity window) only carry a message
        message: data.missing_pages.length ? null : data.message,
      }
      return
    }
    isError.value = true
  } finally {
    isConfirming.value = false
  }
}
</script>

<template>
  <ErrorScreen v-if="isError" />
  <div v-else>
    <div
      ref="cardRef"
      :class="[
        'bg-white shadow-sm',
        isFullscreen
          ? 'overflow-hidden rounded-none ring-0'
          : 'rounded-2xl ring-1 ring-neutral-200',
      ]"
    >
      <!-- Sticky toolbar + progress bar -->
      <div
        :class="[
          'sticky top-14 md:top-0 z-10 bg-white/95 backdrop-blur border-b border-neutral-200',
          isFullscreen ? '' : 'rounded-t-2xl',
        ]"
      >
        <div class="flex items-center gap-1 px-4 py-2 flex-wrap">
          <!-- Page navigation -->
          <Tooltip :text="$t('pdf_viewer.prev_page')" position="bottom">
            <button
              type="button"
              @click="prevPage"
              :disabled="actualPage <= 1"
              class="action-btn"
              :aria-label="$t('pdf_viewer.prev_page')"
            >
              <ChevronLeftIcon class="h-5 w-5" />
            </button>
          </Tooltip>
          <Tooltip :text="$t('pdf_viewer.next_page')" position="bottom">
            <button
              type="button"
              @click="nextPage"
              :disabled="nextPageDelay > 0 || actualPage >= totalPageNumber"
              class="action-btn min-w-9 px-2"
              :aria-label="$t('pdf_viewer.next_page')"
            >
              <ChevronRightIcon v-if="!nextPageDelay" class="h-5 w-5" />
              <span v-else class="text-xs font-medium tabular-nums">
                {{ nextPageDelay }}s
              </span>
            </button>
          </Tooltip>

          <span class="text-sm text-neutral-500 ms-2">
            {{ $t('pdf_viewer.page') }}
            <span class="ms-1 tabular-nums text-neutral-900 font-medium">
              {{ actualPage }}
            </span>
            <span class="mx-1 text-neutral-300">/</span>
            <span class="tabular-nums text-neutral-700">
              {{ totalPageNumber }}
            </span>
          </span>

          <div class="flex-1"></div>

          <!-- Zoom group -->
          <div
            class="flex items-center gap-0.5 ps-2 border-l border-neutral-200"
          >
            <Tooltip :text="$t('pdf_viewer.zoom_out')" position="bottom">
              <button
                type="button"
                @click="zoomOut"
                :disabled="scale <= ZOOM_MIN"
                class="action-btn"
                :aria-label="$t('pdf_viewer.zoom_out')"
              >
                <MagnifyingGlassMinusIcon class="h-5 w-5" />
              </button>
            </Tooltip>
            <Tooltip :text="$t('pdf_viewer.reset_zoom')" position="bottom">
              <button
                type="button"
                @click="resetZoom"
                class="text-xs font-medium text-neutral-700 hover:text-app-red transition-colors px-2 py-1 rounded-md hover:bg-neutral-100 tabular-nums min-w-[3.25rem] text-center"
                :aria-label="$t('pdf_viewer.reset_zoom')"
              >
                {{ zoomPercent }}%
              </button>
            </Tooltip>
            <Tooltip :text="$t('pdf_viewer.zoom_in')" position="bottom">
              <button
                type="button"
                @click="zoomIn"
                :disabled="scale >= ZOOM_MAX"
                class="action-btn"
                :aria-label="$t('pdf_viewer.zoom_in')"
              >
                <MagnifyingGlassPlusIcon class="h-5 w-5" />
              </button>
            </Tooltip>
          </div>

          <!-- Fullscreen toggle -->
          <Tooltip
            :text="
              isFullscreen
                ? $t('pdf_viewer.exit_fullscreen')
                : $t('pdf_viewer.fullscreen')
            "
            position="bottom"
          >
            <button
              type="button"
              @click="toggleFullscreen"
              class="action-btn ms-1"
              :aria-label="
                isFullscreen
                  ? $t('pdf_viewer.exit_fullscreen')
                  : $t('pdf_viewer.fullscreen')
              "
            >
              <ArrowsPointingInIcon v-if="isFullscreen" class="h-5 w-5" />
              <ArrowsPointingOutIcon v-else class="h-5 w-5" />
            </button>
          </Tooltip>
        </div>

        <!-- Reading progress bar -->
        <div class="h-0.5 bg-neutral-100">
          <div
            class="h-full bg-app-red transition-all duration-300 ease-out"
            :style="{ width: progress + '%' }"
          ></div>
        </div>
      </div>

      <!-- Canvas -->
      <div
        ref="canvasContainerRef"
        @mousedown="startPan"
        :class="[
          'bg-neutral-100 overflow-auto select-none',
          isPanning ? 'cursor-grabbing' : 'cursor-grab',
          isFullscreen
            ? 'h-[calc(100vh-3.5rem)] p-6 md:p-10'
            : 'p-4 md:p-6 rounded-b-2xl',
        ]"
      >
        <canvas
          id="the-canvas"
          class="bg-white shadow-md rounded-sm block mx-auto pointer-events-none"
        ></canvas>
      </div>
    </div>

    <ConfirmSection
      v-if="requiresConfirmation"
      :declaration="declaration"
      :confirmButtonDisabled="confirmButtonDisabled"
      :is-read="isRead"
      :date="readDate"
      :certificate-id="certificateId"
      :engagement-blocker="confirmBlocker"
      @confirm-btn-clicked="confirmButtonClicked"
    />
  </div>
</template>

<style scoped>
.action-btn {
  display: inline-flex;
  height: 2.25rem;
  width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 0.5rem;
  color: rgb(82 82 82);
  transition-property: color, background-color;
  transition-duration: 150ms;
}
.action-btn:hover:not(:disabled) {
  background-color: rgb(245 245 245);
  color: #c72772;
}
.action-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.action-btn:focus-visible {
  outline: 2px solid #c72772;
  outline-offset: 2px;
}
</style>
