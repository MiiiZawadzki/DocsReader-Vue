<script setup>
import { reactive, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

import PdfViewer from '@/components/PdfViewer.vue'
import UserTag from '@/components/tags/UserTag.vue'
import DateTag from '@/components/tags/DateTag.vue'
import DocumentStatus from '@/components/DocumentStatus.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'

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
    state.document = response.data.document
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
  <div class="p-10">
    <div
      class="flex flex-col xl:flex-row xl:items-center items-start xl:justify-between"
    >
      <h1 class="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-extralight">
        {{ $t('views.preview.document') }}:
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
    <PdfViewer
      v-if="state.document.fileUrl"
      :pdf="state.document"
      :key="componentKey"
      @reload-pdf="reloadPdf"
    />
    <LoadingScreen v-if="state.isLoading" />
    <ErrorScreen v-if="state.isError" />
  </div>
</template>
