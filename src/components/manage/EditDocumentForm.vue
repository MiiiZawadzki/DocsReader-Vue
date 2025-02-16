<script setup>
import FileUpload from '@/components/FileUpload.vue'
import { watch, ref } from 'vue'
import axios from 'axios'
import { DocumentTextIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  document: Object,
})

const documentData = ref({
  id: '',
  title: '',
  description: '',
  file_name: '',
  declaration: '',
  delay: 0,
  date_from: '',
  date_to: '',
  file: null,
  file_url: '',
})

const updateDocumentData = (doc) => {
  if (doc) {
    documentData.value = {
      id: doc.id || '',
      title: doc.name || '',
      description: doc.description || '',
      declaration: doc.declaration || '',
      delay: doc.delay || 0,
      date_from: doc.dateFrom || '',
      date_to: doc.dateTo || '',
      file_name: doc.fileName || '',
      file_url: doc.fileUrl || '',
      file: null,
    }
  }
}

updateDocumentData(props.document)

watch(
  () => props.document,
  (newDoc) => {
    updateDocumentData(newDoc)
  },
  { deep: true, immediate: true }
)

const onFileSelected = (selectedFile) => {
  documentData.value.file = selectedFile
}

const errors = ref([])
const success = ref('')

const submit = async () => {
  try {
    errors.value = []
    success.value = ''

    var bodyFormData = new FormData()
    bodyFormData.append('title', documentData.value.title)
    bodyFormData.append('description', documentData.value.description)
    bodyFormData.append('declaration', documentData.value.declaration)
    bodyFormData.append('delay', documentData.value.delay)
    bodyFormData.append('date_from', documentData.value.date_from)
    bodyFormData.append('date_to', documentData.value.date_to)
    if (documentData.value.file) {
      bodyFormData.append('file', documentData.value.file)
    }
    const response = await axios.post(
      `/api/manage/documents/${documentData.value.id}`,
      bodyFormData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    success.value = response.data.message
  } catch (error) {
    if (error.hasOwnProperty('response')) {
      errors.value.push(error.response.data.message)
    } else {
      errors.value.push(i18n.t('errors.auth'))
    }
  }
}
</script>

<template>
  <div
    :class="[
      success !== '' ? 'block' : 'hidden',
      'bg-green-100 border rounded-xl my-3 p-5',
    ]"
  >
    <p class="text-neutral-700">{{ success }}</p>
  </div>
  <div
    :class="[
      errors.length ? 'block' : 'hidden',
      'bg-red-100 border rounded-xl my-3 p-5',
    ]"
  >
    <p class="text-neutral-700" v-for="error in errors" :key="error">
      {{ error }}
    </p>
  </div>
  <form
    @submit.prevent="submit"
    enctype="multipart/form-data"
    class="w-full grid grid-cols-1 xl:grid-cols-2 gap-5"
  >
    <div class="flex flex-col">
      <label for="title" class="text-neutral-800 mb-1">
        {{ $t('views.manage_documents.create.fields.title.name') }}
      </label>
      <input
        id="title"
        type="text"
        class="border rounded-lg px-3 py-2"
        v-model="documentData.title"
        :placeholder="
          $t('views.manage_documents.create.fields.title.placeholder')
        "
        required
      />
      <small class="text-neutral-600">
        {{ $t('views.manage_documents.create.fields.title.help') }}
      </small>
    </div>

    <div class="flex flex-col">
      <label for="description" class="text-neutral-800 mb-1">
        {{ $t('views.manage_documents.create.fields.description.name') }}
      </label>
      <textarea
        id="description"
        class="border rounded-lg px-3 py-2"
        v-model="documentData.description"
        :placeholder="
          $t('views.manage_documents.create.fields.description.placeholder')
        "
        required
      ></textarea>
      <small class="text-neutral-600">
        {{ $t('views.manage_documents.create.fields.description.help') }}
      </small>
    </div>

    <div class="flex flex-col">
      <div class="flex justify-start items-center">
        {{ $t('views.manage_documents.edit.fields.actual_file.name') }}:
        <a
          :href="documentData.file_url"
          class="flex ms-2 justify-start items-center bg-white shadow-lg rounded-lg p-1 w-fit text-xs text-neutral-500 hover:bg-neutral-200 break-all"
        >
          <DocumentTextIcon class="h-5 me-1" /> {{ documentData.file_name }}
        </a>
      </div>
      <p class="text-sm my-2 text-neutral-600">
        {{ $t('views.manage_documents.edit.fields.actual_file.annotation') }}
      </p>
      <FileUpload
        @file-selected="onFileSelected"
        :root-file="documentData.file"
      />
    </div>

    <div class="flex flex-col">
      <label for="declaration" class="text-neutral-800 mb-1">
        {{ $t('views.manage_documents.create.fields.declaration.name') }}
      </label>
      <textarea
        id="declaration"
        class="border rounded-lg px-3 py-2"
        v-model="documentData.declaration"
        :placeholder="
          $t('views.manage_documents.create.fields.declaration.placeholder')
        "
      ></textarea>
      <small class="text-neutral-600">
        {{ $t('views.manage_documents.create.fields.declaration.help') }}
      </small>
    </div>

    <div class="flex flex-col w-fit">
      <label for="delay" class="text-neutral-800 mb-1">
        {{ $t('views.manage_documents.create.fields.delay.name') }}
      </label>
      <input
        id="delay"
        type="number"
        class="border rounded-lg px-3 py-2"
        v-model="documentData.delay"
        :placeholder="
          $t('views.manage_documents.create.fields.delay.placeholder')
        "
      />
      <small class="text-neutral-600">
        {{ $t('views.manage_documents.create.fields.delay.help') }}
      </small>
    </div>

    <div class="flex flex-row justify-between gap-5">
      <div class="flex flex-col w-full">
        <label for="date_from" class="text-neutral-800 mb-1">
          {{ $t('views.manage_documents.create.fields.date_from.name') }}
        </label>
        <input
          id="date_from"
          type="date"
          class="border rounded-lg px-3 py-2"
          v-model="documentData.date_from"
          :placeholder="
            $t('views.manage_documents.create.fields.date_from.placeholder')
          "
        />
        <small class="text-neutral-600">
          {{ $t('views.manage_documents.create.fields.date_from.help') }}
        </small>
      </div>

      <div class="flex flex-col w-full">
        <label for="date_to" class="text-neutral-800 mb-1">
          {{ $t('views.manage_documents.create.fields.date_to.name') }}
        </label>
        <input
          id="date_to"
          type="date"
          class="border rounded-lg px-3 py-2"
          v-model="documentData.date_to"
          :placeholder="
            $t('views.manage_documents.create.fields.date_to.placeholder')
          "
        />
        <small class="text-neutral-600">
          {{ $t('views.manage_documents.create.fields.date_to.help') }}
        </small>
      </div>
    </div>

    <div class="w-full flex justify-center xl:col-span-2 mt-4">
      <div class="flex flex-col">
        <button
          type="submit"
          class="border-b-2 border-neutral-600 py-1 px-3 hover:bg-neutral-300"
        >
          {{ $t('views.manage_documents.edit.save_button') }}
        </button>
      </div>
    </div>
  </form>
</template>
