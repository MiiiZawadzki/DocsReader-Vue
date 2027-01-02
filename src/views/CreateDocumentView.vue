<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import CreateDocumentForm from '@/components/CreateDocumentForm.vue'
</script>

<template>
  <div class="documents-bg min-h-full p-10 pt-16">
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

<style scoped>
.documents-bg {
  --crosshair: url("data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'><path d='M9 0v18M0 9h18' stroke='%230f172a' stroke-opacity='0.15' stroke-width='1'/></svg>");

  background-image:
    var(--crosshair), var(--crosshair), var(--crosshair),
    radial-gradient(circle, rgba(15, 23, 42, 0.1) 1px, transparent 1px);
  background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  background-position:
    24px 24px,
    24px calc(100% - 24px),
    calc(100% - 24px) calc(100% - 24px),
    0 0;
  background-size:
    18px 18px,
    18px 18px,
    18px 18px,
    24px 24px;
}
</style>
