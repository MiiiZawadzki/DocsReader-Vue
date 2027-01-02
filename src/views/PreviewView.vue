<script setup>
import { reactive, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

import PdfViewer from '@/components/PdfViewer.vue'
import AppLink from '@/components/AppLink.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import PulsingDot from '@/components/PulsingDot.vue'
import { ArrowLeftIcon, CheckIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const documentId = route.params.uuid

const state = reactive({
  document: {
    id: null,
    name: null,
    description: null,
    status: {},
    fileUrl: null,
    requiresConfirmation: null,
    declaration: null,
    delay: null,
    userTag: null,
    dateTag: null,
    buttonText: null,
    isRead: null,
    readDate: null,
  },
  isLoading: true,
  isError: false,
})

const componentKey = ref(0)

onMounted(async () => {
  reloadPdf()
})

const reloadPdf = async () => {
  try {
    const response = await axios.get(`/api/documents/${documentId}`)
    state.document =
      response.data.document ?? response.data.data ?? state.document
    componentKey.value++
  } catch (error) {
    state.isError = true
    console.error('Error fetching document', error)
  } finally {
    state.isLoading = false
  }
}
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
    <div>
      <div class="-ml-3">
        <AppLink :to="'/documents'">
          <ArrowLeftIcon class="h-4 w-4 me-2" />
          {{ $t('menu.items.documents') }}
        </AppLink>
      </div>

      <div
        class="mt-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-6"
      >
        <h1
          class="text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none min-w-0"
        >
          {{ state.document.name }}
        </h1>
        <div v-if="state.document.status?.name" class="shrink-0">
          <span
            v-if="state.document.status?.read"
            class="inline-flex items-center gap-1.5 bg-emerald-50 ring-1 ring-emerald-200/60 px-3 py-1.5 rounded-full text-sm text-emerald-700 font-medium"
          >
            <CheckIcon class="h-4 w-4" />
            <span>{{ state.document.status.name }}</span>
            <span
              v-if="state.document.status.date"
              class="text-emerald-600 font-normal tabular-nums"
            >
              · {{ state.document.status.date }}
            </span>
          </span>
          <span
            v-else
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-app-red/10 text-app-red text-sm font-medium"
          >
            <PulsingDot color="app-red" :size="2" />
            {{ state.document.status.name }}
          </span>
        </div>
      </div>

      <p
        v-if="state.document.userTag || state.document.dateTag"
        class="mt-3 text-sm text-neutral-500"
      >
        <template v-if="state.document.userTag">
          {{ $t('preview_meta.by_label') }}
          <span class="text-neutral-700">{{ state.document.userTag }}</span>
        </template>
        <span
          v-if="state.document.userTag && state.document.dateTag"
          class="mx-1.5 text-neutral-300"
          >·</span
        >
        <template v-if="state.document.dateTag">
          {{ $t('preview_meta.published_label') }}
          <span class="text-neutral-700 tabular-nums">
            {{ state.document.dateTag }}
          </span>
        </template>
      </p>
    </div>

    <div class="mt-8">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <PdfViewer
        v-else-if="state.document.fileUrl"
        :pdf="state.document"
        :key="componentKey"
        @reload-pdf="reloadPdf"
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
