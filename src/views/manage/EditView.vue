<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import EditDocumentForm from '@/components/manage/EditDocumentForm.vue'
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
  <div class="p-10">
    <Bar
      :title="$t('views.manage_documents.edit.title')"
      :uuid="documentId"
      active="manage_documents_edit"
    />
    <LoadingScreen v-if="state.isLoading" />
    <EditDocumentForm v-else :document="state.document" />
    <ErrorScreen v-if="state.isError" />
  </div>
</template>
