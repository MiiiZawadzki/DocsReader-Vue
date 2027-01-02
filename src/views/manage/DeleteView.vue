<script setup>
import { reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import DocumentTabs from '@/components/manage/DocumentTabs.vue'
import DeleteScreen from '@/components/manage/DeleteScreen.vue'
import DeleteSuccessScreen from '@/components/manage/DeleteSuccessScreen.vue'

const route = useRoute()
const router = useRouter()
const documentId = route.params.uuid

const state = reactive({
  document: { id: null, name: null },
  isLoading: true,
  isDeleting: false,
  isSuccess: false,
  isError: false,
})

const countdown = ref(3)
let timer = null

const startCountdown = () => {
  timer = setInterval(() => {
    if (countdown.value > 1) {
      countdown.value--
    } else {
      clearInterval(timer)
      router.push('/manage/documents')
    }
  }, 1000)
}

const goBackNow = () => {
  if (timer) clearInterval(timer)
  router.push('/manage/documents')
}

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

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const onDelete = async () => {
  state.isDeleting = true
  try {
    const response = await axios.delete(
      `/api/manage/documents/${documentId}/delete`
    )
    if (response.status === 200) {
      state.isSuccess = true
      startCountdown()
    }
  } catch (error) {
    state.isError = true
    console.error('Error deleting document', error)
  } finally {
    state.isDeleting = false
  }
}
</script>

<template>
  <div>
    <DocumentTabs :uuid="documentId" />

    <h1
      class="mt-8 text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none"
    >
      {{ $t('views.manage_documents_document_delete.title') }}
    </h1>
    <p class="mt-3 text-sm text-neutral-500">
      {{ $t('views.manage_documents_document_delete.subtitle') }}
    </p>

    <div class="mt-8">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-else-if="state.isError" />
      <DeleteSuccessScreen
        v-else-if="state.isSuccess"
        :countdown="countdown"
        @back-now="goBackNow"
      />
      <DeleteScreen
        v-else
        :document-name="state.document?.name ?? ''"
        :is-deleting="state.isDeleting"
        @delete-document="onDelete"
      />
    </div>
  </div>
</template>
