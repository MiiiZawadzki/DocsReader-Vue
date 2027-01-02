<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import CreateDocumentForm from '@/components/CreateDocumentForm.vue'
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center gap-1 border-b border-neutral-200">
      <RouterLink
        :to="'/manage/documents'"
        class="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-neutral-500 hover:text-app-red border-b-2 -mb-px border-transparent transition-colors whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red rounded-t"
      >
        <ArrowLeftIcon class="h-4 w-4" />
        {{ $t('menu.items.manage_documents') }}
      </RouterLink>
    </div>

    <h1
      class="mt-8 text-3xl md:text-4xl xl:text-5xl font-extralight tracking-tight text-neutral-900 leading-tight md:leading-10 xl:leading-none"
    >
      {{ $t('views.manage_documents.create.title') }}
    </h1>
    <p class="mt-3 text-sm text-neutral-500">
      {{ $t('views.manage_documents.create.subtitle') }}
    </p>

    <div class="mt-8">
      <CreateDocumentForm />
    </div>
  </div>
</template>
