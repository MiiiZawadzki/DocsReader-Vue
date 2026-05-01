<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import UserTag from '@/components/tags/UserTag.vue'
import DateTag from '@/components/tags/DateTag.vue'
import DocumentStatus from '@/components/DocumentStatus.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import ManagerPdfViewer from '@/components/manage/ManagerPdfViewer.vue'
import Bar from '@/components/manage/Bar.vue'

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
    state.document = response.data.document
  } catch (error) {
    state.isError = true
    console.error('Error fetching document', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="p-10">
    <Bar
      :title="$t('views.manage_documents.preview.title')"
      :uuid="state.document.id"
      active="manage_documents_preview"
    />
    <div
      class="flex flex-col xl:flex-row xl:items-center items-start xl:justify-between"
    >
      <h1 class="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-extralight">
        {{ $t('views.manage_documents.preview.document') }}:
        <span class="font-normal">{{ state.document.name }}</span>
      </h1>
      <DocumentStatus
        class="mt-2 xl:mt-0"
        :read="state.document.status.read"
        :readDate="state.document.status.date"
      />
    </div>
    <hr class="my-3" />
    <div class="flex flex-row mb-2 gap-2">
      <UserTag :user="state.document.userTag" :userId="state.document.authorId" />
      <DateTag :date="state.document.dateTag" />
    </div>
    <hr class="my-3" />
    <ManagerPdfViewer v-if="state.document.fileUrl" :pdf="state.document" />
    <LoadingScreen v-if="state.isLoading" />
    <ErrorScreen v-if="state.isError" />
  </div>
</template>
