<script setup>
import { DocumentTextIcon, ArrowUpTrayIcon } from '@heroicons/vue/24/outline'
import { ref, watch } from 'vue'

const props = defineProps({
  rootFile: Object,
})

const fileInput = ref(null)
const file = ref(null)
const isDragOver = ref(false)
const emit = defineEmits(['file-selected'])

watch(
  () => props.rootFile,
  (newVal) => {
    if (newVal === null) {
      file.value = null
      if (fileInput.value) fileInput.value.value = ''
    }
  }
)

const handleFileUpload = () => {
  file.value = fileInput.value.files[0]
  emit('file-selected', file.value)
}

const onDrop = (event) => {
  isDragOver.value = false
  const dropped = event.dataTransfer.files?.[0]
  if (!dropped) return
  if (!/\.pdf$/i.test(dropped.name)) return
  file.value = dropped
  const dataTransfer = new DataTransfer()
  dataTransfer.items.add(dropped)
  fileInput.value.files = dataTransfer.files
  emit('file-selected', file.value)
}
</script>

<template>
  <label
    for="file"
    @dragover.prevent="isDragOver = true"
    @dragleave.prevent="isDragOver = false"
    @drop.prevent="onDrop"
    :class="[
      'group relative flex flex-col items-center justify-center gap-2 px-6 py-8 rounded-2xl border-2 border-dashed transition-colors cursor-pointer focus-within:ring-2 focus-within:ring-app-red',
      file
        ? 'border-app-red/40 bg-app-red/5'
        : isDragOver
          ? 'border-app-red bg-app-red/5'
          : 'border-neutral-300 bg-white hover:border-app-red/50 hover:bg-neutral-50',
    ]"
  >
    <template v-if="!file">
      <div
        class="h-10 w-10 rounded-full bg-neutral-100 group-hover:bg-app-red/10 flex items-center justify-center transition-colors"
      >
        <ArrowUpTrayIcon
          class="h-5 w-5 text-neutral-500 group-hover:text-app-red transition-colors"
        />
      </div>
      <p class="text-sm font-medium text-neutral-800">
        {{ $t('views.manage_documents.create.fields.file.click') }}
      </p>
      <p class="text-xs text-neutral-500">PDF</p>
    </template>

    <template v-else>
      <div
        class="h-10 w-10 rounded-full bg-app-red/10 flex items-center justify-center"
      >
        <DocumentTextIcon class="h-5 w-5 text-app-red" />
      </div>
      <p class="text-sm font-medium text-neutral-900 break-all text-center">
        {{ file.name }}
      </p>
      <p class="text-xs text-app-red">
        {{ $t('views.manage_documents.create.fields.file.change') }}
      </p>
    </template>
  </label>

  <input
    id="file"
    ref="fileInput"
    @change="handleFileUpload"
    type="file"
    class="hidden"
    accept=".pdf"
  />

  <p class="mt-1.5 text-xs text-neutral-500">
    {{ $t('views.manage_documents.create.fields.file.help') }}
  </p>
</template>
