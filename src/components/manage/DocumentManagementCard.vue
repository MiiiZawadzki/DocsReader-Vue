<script setup>
import UserAvatar from '@/components/UserAvatar.vue'
import {
  EyeIcon,
  PencilIcon,
  ChartPieIcon,
  TrashIcon,
  UserPlusIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  LockClosedIcon,
} from '@heroicons/vue/24/outline'
import DocumentActionButton from '@/components/manage/DocumentActionButton.vue'

defineProps({
  document: Object,
})
</script>

<template>
  <div
    class="group bg-white rounded-2xl ring-1 ring-neutral-200 shadow-xs overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-app-red/40 flex flex-col"
  >
    <RouterLink
      :to="{
        name: 'manage_documents_preview',
        params: { uuid: document.id },
      }"
      class="block p-5 flex-1 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red rounded-t-2xl"
    >
      <div class="flex items-start gap-3">
        <div
          class="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-app-red/10 text-app-red shrink-0 transition-colors group-hover:bg-app-red/15"
        >
          <DocumentTextIcon class="h-5 w-5" />
        </div>
        <div class="flex-1 min-w-0">
          <h3
            class="text-base font-medium text-neutral-900 leading-snug line-clamp-2 group-hover:text-app-red transition-colors"
          >
            {{ document.name }}
          </h3>
          <span
            v-if="document.requiresConfirmation"
            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-app-red/10 text-app-red text-xs font-medium mt-1"
          >
            <LockClosedIcon class="h-3 w-3" />
            {{ $t('badges.confirmation_required') }}
          </span>
        </div>
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-2">
        <span
          class="inline-flex items-center gap-1.5 bg-neutral-100/80 ring-1 ring-neutral-200/60 px-2.5 py-1 rounded-full text-xs text-neutral-700 max-w-full"
        >
          <UserAvatar
            :userId="document.authorId"
            :size="14"
            :alt="document.userTag"
          />
          <span class="truncate">{{ document.userTag }}</span>
        </span>
        <span
          class="inline-flex items-center gap-1.5 bg-neutral-100/80 ring-1 ring-neutral-200/60 px-2.5 py-1 rounded-full text-xs text-neutral-700"
        >
          <CalendarDaysIcon class="h-3 w-3" />
          <span class="tabular-nums">{{ document.dateTag }}</span>
        </span>
      </div>
    </RouterLink>

    <!-- Action bar -->
    <div
      class="border-t border-neutral-100 px-4 py-2.5 flex items-center gap-1"
    >
      <DocumentActionButton
        :to="{
          name: 'manage_documents_preview',
          params: { uuid: document.id },
        }"
        :title="$t('views.manage_documents.preview_button')"
      >
        <EyeIcon class="h-4 w-4" />
      </DocumentActionButton>
      <DocumentActionButton
        :to="{
          name: 'manage_documents_edit',
          params: { uuid: document.id },
        }"
        :title="$t('views.manage_documents.edit_button')"
      >
        <PencilIcon class="h-4 w-4" />
      </DocumentActionButton>
      <DocumentActionButton
        :to="{
          name: 'manage_documents_users',
          params: { uuid: document.id },
        }"
        :title="$t('views.manage_documents.users_button')"
      >
        <UserPlusIcon class="h-4 w-4" />
      </DocumentActionButton>
      <DocumentActionButton
        :to="{
          name: 'manage_documents_document_statistics',
          params: { uuid: document.id },
        }"
        :title="$t('views.manage_documents.statistics_button')"
      >
        <ChartPieIcon class="h-4 w-4" />
      </DocumentActionButton>
      <DocumentActionButton
        class="ml-auto"
        :to="{
          name: 'manage_documents_document_delete',
          params: { uuid: document.id },
        }"
        :title="$t('views.manage_documents.delete_button')"
        variant="danger"
      >
        <TrashIcon class="h-4 w-4" />
      </DocumentActionButton>
    </div>
  </div>
</template>
