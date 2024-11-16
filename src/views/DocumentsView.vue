<script setup>
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
import ListFilter from '../components/ListFilter.vue'
import DocumentCard from './DocumentCard.vue'
</script>

<template>
  <div class="p-10">
    <h1 class="text-5xl font-extralight">{{ $t('views.documents.title') }}</h1>

    <!-- filters -->
    <div class="mt-10 grid grid-cols-1 md:grid-cols-2  xl:grid-cols-5 gap-5">
      <ListFilter type="text" name="title" :placeholder="$t('views.documents.filters.title')" />
      <ListFilter type="text" name="description" :placeholder="$t('views.documents.filters.description')" />
      <ListFilter type="text" name="uploaded_by" :placeholder="$t('views.documents.filters.uploaded_by')" />
      <ListFilter type="date" name="date" :placeholder="$t('views.documents.filters.date')" />

      <div class="flex col-span-1 md:col-span-2 xl:col-span-1">
        <button
          class="border rounded-lg p-3 bg-neutral-200 hover:bg-neutral-300 w-screen xl:w-fit flex flex-row justify-center items-center">
          <MagnifyingGlassIcon class="h-5 me-2" />
          {{ $t('views.documents.search_button') }}
        </button>
      </div>
    </div>

    <!-- data -->
    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
      <DocumentCard />
    </div>
  </div>
</template>

<style scoped></style>
