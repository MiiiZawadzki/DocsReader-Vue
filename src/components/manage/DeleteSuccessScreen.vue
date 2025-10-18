<script setup>
import { DocumentCheckIcon } from '@heroicons/vue/24/outline'

defineProps({
  countdown: Number,
})
</script>

<template>
  <div class="flex col-span-full w-full items-center justify-center">
    <div
      class="flex justify-center flex-col items-center text-center p-6 w-full bg-green-50 shadow-lg border-2 border-green-100 rounded-lg"
    >
      <h1 class="text-2xl flex justify-center text-green-800">
        <DocumentCheckIcon class="h-8 flex me-2" />
        {{ $t('views.manage_documents_document_delete.success_title') }}
      </h1>
      <p class="text-gray-700 mt-4">
        {{
          $t('views.manage_documents_document_delete.success_description', {
            seconds: countdown,
          })
        }}
      </p>
    </div>
  </div>
</template>
