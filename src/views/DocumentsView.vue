<script setup>
import ListFilter from '@/components/ListFilter.vue';
import DocumentCard from '@/components/DocumentCard.vue';
import documentsData from '@/documents.json'
import { ref } from 'vue';
import SearchButton from '@/components/SearchButton.vue'

const documents = ref(documentsData)
</script>

<template>
  <div class="p-10">
    <h1 class="text-5xl font-extralight">{{ $t('views.documents.title') }}</h1>

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2  xl:grid-cols-5 gap-5">
      <ListFilter type="text" name="title" :placeholder="$t('views.documents.filters.title')" />
      <ListFilter type="text" name="description" :placeholder="$t('views.documents.filters.description')" />
      <ListFilter type="text" name="uploaded_by" :placeholder="$t('views.documents.filters.uploaded_by')" />
      <ListFilter type="date" name="date" :placeholder="$t('views.documents.filters.date')" />

      <div class="flex col-span-1 md:col-span-2 xl:col-span-1">
        <SearchButton />
      </div>
    </div>

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      <DocumentCard v-for="document in documents" :key="document.id" :document="document" />
    </div>
  </div>
</template>
