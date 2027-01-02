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
  <div class="documents-bg min-h-full p-10 pt-16">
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
