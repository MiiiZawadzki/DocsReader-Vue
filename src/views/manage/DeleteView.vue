<script setup>
import { useRoute, useRouter } from 'vue-router'
import ErrorScreen from '@/components/ErrorScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import axios from 'axios'
import { reactive, ref } from 'vue'
import Bar from '@/components/manage/Bar.vue'
import DeleteScreen from '@/components/manage/DeleteScreen.vue'
import DeleteSuccessScreen from '@/components/manage/DeleteSuccessScreen.vue'

const route = useRoute()
const router = useRouter()

const documentId = route.params.uuid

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

const state = reactive({
  isLoading: false,
  isSuccess: false,
  isError: false,
})

const onDeleteClick = async () => {
  state.isLoading = true
  try {
    const response = await axios.delete(
      `/api/manage/documents/${documentId}/delete`
    )
    if (response.status === 200) {
      startCountdown()
      state.isSuccess = true
    }
  } catch (error) {
    state.isError = true
    console.error('Error deleting document', error)
  } finally {
    state.isLoading = false
  }
}
</script>

<template>
  <div class="p-10">
    <Bar
      :title="$t('views.manage_documents_document_delete.title')"
      :uuid="documentId"
      active="manage_documents_document_delete"
    />

    <div class="grid gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <DeleteSuccessScreen v-if="state.isSuccess" :countdown="countdown" />
      <DeleteScreen
        @delete-document="onDeleteClick"
        v-if="!state.isError && !state.isLoading && !state.isSuccess"
      />
    </div>
  </div>
</template>
