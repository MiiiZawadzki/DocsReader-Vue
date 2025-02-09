<script setup>
import { DocumentTextIcon } from '@heroicons/vue/24/outline'

import { ref, watch } from 'vue'

const props = defineProps({
  rootFile: Object,
})

const fileInput = ref(null)
const file = ref(null)
const emit = defineEmits(['file-selected'])

watch(
  () => props.rootFile,
  (newVal) => {
    if (newVal === null) {
      file.value = null
      fileInput.value.value = ''
    }
  }
)

const handleFileUpload = async () => {
  file.value = fileInput.value.files[0]

  emit('file-selected', file.value)
}
</script>

<template>
  <label for="file" class="text-neutral-800 mb-1 flex flex-col" @click="log">
    <p class="me-2 mb-1">
      {{ $t('views.manage_documents.create.fields.file.name') }}
    </p>
    <p
      :class="[
        file === null ? '' : 'border-green-300',
        'border border-dashed rounded-lg bg-white px-24 py-6 text-gray-400 flex flex-col justify-center items-center',
      ]"
    >
      <span
        id="select-file-message"
        :class="[file === null ? '' : 'hidden', 'flex']"
      >
        {{ $t('views.manage_documents.create.fields.file.click') }}
      </span>
      <span
        id="selected-file-name"
        :class="[file === null ? 'hidden' : '', 'flex items-center']"
      >
        <DocumentTextIcon class="h-5 me-1" /> {{ file ? file.name : '' }}
      </span>
      <span
        id="change-file-message"
        :class="[file === null ? 'hidden' : '', 'flex text-xs mt-1']"
      >
        [ {{ $t('views.manage_documents.create.fields.file.change') }} ]
      </span>
    </p>
  </label>
  <input
    id="file"
    ref="fileInput"
    v-on:change="handleFileUpload"
    type="file"
    class="hidden"
    accept=".pdf"
  />
  <small class="text-neutral-600">
    {{ $t('views.manage_documents.create.fields.file.help') }}
  </small>
</template>
