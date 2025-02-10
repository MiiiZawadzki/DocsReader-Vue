<script setup>
import { ArrowLeftIcon, PencilIcon } from '@heroicons/vue/24/outline'
import PreviewActionButton from './PreviewActionButton.vue'
</script>

<template>
  <div class="bg-white text-[#e882b2] rounded shadow-lg mb-12">
    <h2 class="text-xl p-4">
      {{ $t('views.manage_documents.preview.preview_mode') }}
    </h2>
    <hr class="mx-4" />
    <div class="flex flex-row gap-4 p-4">
      <PreviewActionButton to="/manage/documents">
        <ArrowLeftIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('general.back') }}</p>
      </PreviewActionButton>
      <PreviewActionButton to="">
        <PencilIcon class="p-0 m-0 w-h h-5 me-1" />
        <p>{{ $t('views.manage_documents.edit_button') }}</p>
      </PreviewActionButton>
    </div>
  </div>
</template>
