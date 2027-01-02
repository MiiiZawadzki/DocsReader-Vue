<script setup>
import { useRoute, RouterLink } from 'vue-router'
import {
  ArrowLeftIcon,
  EyeIcon,
  PencilIcon,
  UserPlusIcon,
  ChartPieIcon,
  TrashIcon,
} from '@heroicons/vue/24/outline'

defineProps({
  uuid: { type: String, required: true },
})

const route = useRoute()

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
  <div class="flex flex-wrap items-center gap-1 border-b border-neutral-200">
    <RouterLink
      :to="'/manage/documents'"
      class="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-neutral-500 hover:text-app-red border-b-2 -mb-px border-transparent transition-colors whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red rounded-t me-2"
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
      :to="{ name: tab.name, params: { uuid } }"
      :class="[
        'inline-flex items-center gap-2 px-3 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red rounded-t',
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
</template>
