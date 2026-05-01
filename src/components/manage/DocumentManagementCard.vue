<script setup>
import {
  EyeIcon,
  PencilIcon,
  ChartPieIcon,
  TrashIcon,
  UserPlusIcon,
} from '@heroicons/vue/24/outline'
import UserTag from '@/components/tags/UserTag.vue'
import DateTag from '@/components/tags/DateTag.vue'
import DocumentActionButton from '@/components/manage/DocumentActionButton.vue'

const props = defineProps({
  document: Object,
})
</script>

<template>
  <div
    class="rounded-xl bg-white shadow-lg rounded-lg p-5 flex flex-col md:flex-row justify-between hover:outline hover:outline-neutral-300"
  >
    <div>
      <div class="flex flex-col xl:flex-row justify-between">
        <h3 class="text-2xl">{{ document.name }}</h3>
      </div>

      <div class="flex flex-row my-2 gap-2">
        <UserTag :user="document.userTag" :userId="document.authorId" />
        <DateTag :date="document.dateTag" />
      </div>
    </div>
    <div class="flex justify-center">
      <div class="flex flex-col md:flex-row items-center h-full w-full">
        <DocumentActionButton
          :url="{
            name: 'manage_documents_preview',
            params: { uuid: document.id },
          }"
        >
          <EyeIcon class="h-6" />
        </DocumentActionButton>
        <DocumentActionButton
          :url="{
            name: 'manage_documents_edit',
            params: { uuid: document.id },
          }"
        >
          <PencilIcon class="h-6" />
        </DocumentActionButton>
        <DocumentActionButton
          :url="{
            name: 'manage_documents_users',
            params: { uuid: document.id },
          }"
        >
          <UserPlusIcon class="h-6" />
        </DocumentActionButton>
        <DocumentActionButton
          :url="{
            name: 'manage_documents_document_statistics',
            params: { uuid: document.id },
          }"
        >
          <ChartPieIcon class="h-6" />
        </DocumentActionButton>
        <DocumentActionButton
          :url="{
            name: 'manage_documents_document_delete',
            params: { uuid: document.id },
          }"
        >
          <TrashIcon class="h-6" />
        </DocumentActionButton>
      </div>
    </div>
  </div>
</template>
