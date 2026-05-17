<script setup>
import { reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

import ManagerPdfViewer from '@/components/manage/ManagerPdfViewer.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import Tooltip from '@/components/Tooltip.vue'
import {
  ArrowLeftIcon,
  EyeIcon,
  PencilIcon,
  UserPlusIcon,
  ChartPieIcon,
  TrashIcon,
} from '@heroicons/vue/24/outline'

const route = useRoute()
const documentId = route.params.uuid

const state = reactive({
  document: {
    id: null,
    name: null,
    description: null,
    status: {},
    fileUrl: null,
    hasDeclaration: null,
    declaration: null,
    delay: null,
    userTag: null,
    dateTag: null,
    buttonText: null,
  },
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(`/api/manage/documents/${documentId}`)
    state.document =
      response.data.document ?? response.data.data ?? state.document
  } catch (error) {
    state.isError = true
    console.error('Error fetching document', error)
  } finally {
    state.isLoading = false
  }
})

const tabs = [
  {
    name: 'manage_documents_preview',
    icon: EyeIcon,
    labelKey: 'views.manage_documents.preview_button',
  },
  {
    name: 'manage_documents_edit',
    icon: PencilIcon,
    labelKey: 'views.manage_documents.edit_button',
  },
  {
    name: 'manage_documents_users',
    icon: UserPlusIcon,
    labelKey: 'views.manage_documents.users_button',
  },
  {
    name: 'manage_documents_document_statistics',
    icon: ChartPieIcon,
    labelKey: 'views.manage_documents.statistics_button',
  },
  {
    name: 'manage_documents_document_delete',
    icon: TrashIcon,
    labelKey: 'views.manage_documents.delete_button',
    danger: true,
  },
]

const isActive = (name) => route.name === name
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
    <!-- Tab strip — back link + switches between manage sub-views for this document -->
    <div class="flex flex-wrap items-center gap-1 border-b border-neutral-200">
      <RouterLink
        :to="'/manage/documents'"
        class="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-neutral-500 hover:text-app-red border-b-2 -mb-px border-transparent transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red rounded-t me-2"
        :title="$t('menu.items.manage_documents')"
        :aria-label="$t('menu.items.manage_documents')"
      >
        <ArrowLeftIcon class="h-4 w-4" />
        <span class="hidden sm:inline">
          {{ $t('menu.items.manage_documents') }}
        </span>
      </RouterLink>

      <span
        aria-hidden="true"
        class="h-5 w-px bg-neutral-200 mx-1 hidden sm:block"
      ></span>

      <RouterLink
        v-for="tab in tabs"
        :key="tab.name"
        :to="{ name: tab.name, params: { uuid: documentId } }"
        :class="[
          'inline-flex items-center gap-2 px-3 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red rounded-t',
          isActive(tab.name)
            ? tab.danger
              ? 'border-red-500 text-red-600'
              : 'border-app-red text-app-red'
            : tab.danger
              ? 'border-transparent text-neutral-500 hover:text-red-600'
              : 'border-transparent text-neutral-500 hover:text-neutral-900',
        ]"
      >
        <component :is="tab.icon" class="h-4 w-4" />
        {{ $t(tab.labelKey) }}
      </RouterLink>
    </div>

    <!-- Title + preview-mode badge -->
    <div
      class="mt-8 flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-6"
    >
      <h1
        class="text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight min-w-0"
      >
        {{ state.document.name }}
      </h1>
      <div class="shrink-0">
        <Tooltip
          :text="$t('views.manage_documents.preview_mode_hint')"
          position="bottom"
        >
          <span
            tabindex="0"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 ring-1 ring-amber-200/70 text-sm text-amber-700 font-medium cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <EyeIcon class="h-4 w-4" />
            {{ $t('views.manage_documents.preview_mode_badge') }}
          </span>
        </Tooltip>
      </div>
    </div>

    <!-- Plain meta line -->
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

    <!-- PDF -->
    <div class="mt-6">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <ManagerPdfViewer
        v-else-if="state.document.fileUrl"
        :pdf="state.document"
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
