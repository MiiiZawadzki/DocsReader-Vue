<script setup>
import ListFilter from '@/components/ListFilter.vue';
import { PlusIcon, ChartPieIcon } from '@heroicons/vue/24/outline';
import DocumentManagementCard from '@/components/DocumentManagementCard.vue';
import documentsData from '@/documents.json'
import { ref } from 'vue';
import SearchButton from '@/components/SearchButton.vue'

const documents = ref(documentsData)

</script>

<template>
  <div class="p-10">
    <h1 class="text-5xl font-extralight"> {{ $t('views.manage_documents.title') }}</h1>

    <div class="mt-10 flex flex-col lg:flex-row gap-10 w-fit">
      <RouterLink to="/manage/documents/create" class="flex flex-row justify-center items-center w-full border-neutral-500 border-b-2 p-2 text-nowrap hover:bg-neutral-300">
        <PlusIcon class="h-5 me-2" />
        {{ $t('views.manage_documents.create_button') }}
      </RouterLink>

      <button class="flex flex-row justify-center items-center w-full border-neutral-500 border-b-2 p-2 text-nowrap">
        <ChartPieIcon class="h-5 me-2" />
        {{ $t('views.manage_documents.statistics_button') }}
      </button>
    </div>

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2  xl:grid-cols-5 gap-5">
      <ListFilter type="text" name="title" :placeholder="$t('views.documents.filters.title')" />
      <ListFilter type="date" name="date" :placeholder="$t('views.documents.filters.date')" />

      <div class="flex col-span-1 md:col-span-2 xl:col-span-1">
        <SearchButton />
      </div>
    </div>

    <div class="mt-10 flex flex-col gap-5">
      <DocumentManagementCard v-for="document in documents" :key="document.id" :document="document" />
    </div>
  </div>
</template>
