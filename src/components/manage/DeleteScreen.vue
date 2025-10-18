<script setup>
import { ExclamationTriangleIcon, TrashIcon } from '@heroicons/vue/24/outline'
import AppButton from '../AppButton.vue'

const emit = defineEmits(['delete-document'])

const handleDelete = async () => {
  emit('delete-document')
}
</script>

<template>
  <div class="w-100 bg-white shadow-lg rounded-lg p-4">
    <div class="p-5 shadow-lg border bg-neutral-50">
      <h3 class="text-xl font-medium mb-2 text-neutral-600">
        {{ $t('views.manage_documents_document_delete.page_info') }}
      </h3>
      <div class="bg-neutral-200 p-4 rounded my-4 w-fit">
        <h6 class="text-md font-light text-neutral-500 flex items-center">
          <ExclamationTriangleIcon class="h-4 w-4 text-yellow-500 me-1" />
          {{ $t('views.manage_documents_document_delete.page_warning') }}
        </h6>
      </div>
    </div>
    <AppButton class="text-lg mt-10 mb-4 ml-2" :onClick="handleDelete">
      <TrashIcon class="h-6 me-2" />
      {{ $t('views.manage_documents_document_delete.delete') }}
    </AppButton>
  </div>
</template>
