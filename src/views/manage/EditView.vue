<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import EditDocumentForm from '@/components/manage/EditDocumentForm.vue'
import DocumentTabs from '@/components/manage/DocumentTabs.vue'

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
    dateFrom: null,
    dateTo: null,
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
  <div>
    <DocumentTabs :uuid="documentId" />

    <h1
      class="mt-8 text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none"
    >
      {{ $t('views.manage_documents.edit.title') }}
    </h1>
    <p
      v-if="state.document?.name"
      class="mt-3 text-sm text-neutral-500 truncate"
    >
      {{ $t('views.manage_documents.edit.subtitle') }}
      <span class="mx-1.5 text-neutral-300">·</span>
      <span class="text-neutral-700">{{ state.document.name }}</span>
    </p>

    <div class="mt-8">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <EditDocumentForm v-else :document="state.document" />
    </div>
  </div>
</template>
