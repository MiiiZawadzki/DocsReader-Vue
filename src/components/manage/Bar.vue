<script setup>
import {
  ArrowLeftIcon,
  ChartPieIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  UserPlusIcon,
} from '@heroicons/vue/24/outline'
import PreviewActionButton from './PreviewActionButton.vue'

defineProps({
  uuid: String,
  active: String,
  title: String,
})
</script>

<template>
  <div class="bg-white text-[#e882b2] rounded shadow-lg mb-12">
    <h2 class="text-3xl font-light p-4">
      {{ title }}
    </h2>
    <hr class="mx-4" />
    <div class="flex flex-row gap-4 p-4">
      <PreviewActionButton
        :url="{
          name: 'manage_documents',
        }"
        :is-active="active === 'manage_documents'"
      >
        <ArrowLeftIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('general.back') }}</p>
      </PreviewActionButton>
      <PreviewActionButton
        :url="{
          name: 'manage_documents_preview',
          params: { uuid: uuid },
        }"
        :is-active="active === 'manage_documents_preview'"
      >
        <EyeIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('views.manage_documents.preview_button') }}</p>
      </PreviewActionButton>
      <PreviewActionButton
        :url="{
          name: 'manage_documents_edit',
          params: { uuid: uuid },
        }"
        :is-active="active === 'manage_documents_edit'"
      >
        <PencilIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('views.manage_documents.edit_button') }}</p>
      </PreviewActionButton>
      <PreviewActionButton
        :url="{
          name: 'manage_documents_users',
          params: { uuid: uuid },
        }"
        :is-active="active === 'manage_documents_users'"
      >
        <UserPlusIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('views.manage_documents.users_button') }}</p>
      </PreviewActionButton>
      <PreviewActionButton
        :url="{
          name: 'manage_documents_document_statistics',
          params: { uuid: uuid },
        }"
        :is-active="active === 'manage_documents_document_statistics'"
      >
        <ChartPieIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('views.manage_documents.statistics_button') }}</p>
      </PreviewActionButton>
      <PreviewActionButton
        :url="{
          name: 'manage_documents_document_delete',
          params: { uuid: uuid },
        }"
        :is-active="active === 'manage_documents_document_delete'"
      >
        <TrashIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('views.manage_documents.delete_button') }}</p>
      </PreviewActionButton>
    </div>
  </div>
</template>
