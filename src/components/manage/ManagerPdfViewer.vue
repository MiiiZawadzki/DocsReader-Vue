<script setup>
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DocumentCheckIcon,
} from '@heroicons/vue/24/outline'
import { onMounted, ref } from 'vue'
import { usePdf } from '@/composables/usePdf'
import ErrorScreen from '@/components/ErrorScreen.vue'
import ConfirmSection from '../pdf/ConfirmSection.vue'

const { loadPdf, renderPage } = usePdf()
const props = defineProps({
  pdf: Object,
})

const actualPage = ref(1)
const totalPageNumber = ref(null)
const hasDeclaration = ref(false)
const declaration = ref('')
let pdf = null
let canvas = null
let isError = ref(false)
const isRead = ref(false)
const confirmButtonDisabled = ref(false)

onMounted(async () => {
  try {
    canvas = document.getElementById('the-canvas')
    pdf = await loadPdf(props.pdf.fileUrl)
    declaration.value = props.pdf.declaration
    hasDeclaration.value = props.pdf.hasDeclaration
    totalPageNumber.value = pdf.numPages

    await renderPage(pdf, actualPage.value, canvas)
  } catch (error) {
    isError = true
  }
})

const nextPage = async () => {
  if (actualPage.value < totalPageNumber.value) {
    actualPage.value++
    await renderPage(pdf, actualPage.value, canvas)
  }
}

const prevPage = async () => {
  if (actualPage.value > 1) {
    actualPage.value--
    await renderPage(pdf, actualPage.value, canvas)
  }
}
</script>

<template>
  <div v-if="isError">
    <ErrorScreen />
  </div>
  <div v-else>
    <div class="w-full p-1 bg-neutral-300 rounded">
      <div
        class="sticky top-16 md:top-0 flex items-center gap-2 bg-neutral-100 border rounded p-1 mb-1"
      >
        <button
          class="border rounded p-2 hover:bg-neutral-300"
          @click="prevPage"
        >
          <ArrowLeftIcon class="h-5" />
        </button>
        <button
          class="border rounded p-2 hover:bg-neutral-300"
          @click="nextPage"
        >
          <ArrowRightIcon class="flex h-5" />
        </button>
        <p class="font-thin text-neutral-600">
          {{ $t('pdf_viewer.page') }}: {{ actualPage }} / {{ totalPageNumber }}
        </p>
      </div>
      <canvas id="the-canvas" class="max-w-full"></canvas>
    </div>
    <div v-if="isRead" class="border rounded mt-4 p-4 w-full bg-green-50">
      <div class="flex items-center text-green-800">
        <DocumentCheckIcon class="h-6 mr-2" />
        <h2 class="text-xl">
          {{ $t('pdf_viewer.document_confirmed') }}
        </h2>
      </div>
      <small class="text-neutral-900">
        {{ $t('pdf_viewer.confirmed_at') }}
        <strong>{{ readDate }}</strong>
      </small>
    </div>
    <ConfirmSection
      v-if="hasDeclaration && !isRead"
      :declaration="declaration"
      :confirmButtonDisabled="confirmButtonDisabled"
    />
  </div>
</template>

<style scoped>
button:disabled,
button[disabled] {
  background-color: #b1b1b1;
}
</style>
