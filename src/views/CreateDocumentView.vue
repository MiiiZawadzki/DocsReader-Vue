<script setup>
import CreateDocumentForm from '@/components/CreateDocumentForm.vue'
</script>

<template>
  <div class="p-10">
    <div
      class="flex flex-col xl:flex-row xl:items-center items-start xl:justify-between"
    >
      <h1 class="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-extralight">
        {{ $t('views.manage_documents.create.title') }}
      </h1>
    </div>
    <hr class="my-3" />
    <div class="flex flex-col">
      <CreateDocumentForm />
    </div>
  </div>
</template>
