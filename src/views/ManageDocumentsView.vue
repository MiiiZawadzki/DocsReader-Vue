<script setup>
import ListFilter from '@/components/ListFilter.vue'
import { PlusIcon, ChartPieIcon } from '@heroicons/vue/24/outline'
import DocumentManagementCard from '@/components/manage/DocumentManagementCard.vue'
import { reactive, onMounted } from 'vue'
import SearchButton from '@/components/SearchButton.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import axios from 'axios'

const state = reactive({
  documents: {},
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(`/api/manage/documents`)
    state.documents = response.data.documents
  } catch (error) {
    state.isError = true
    console.error('Error fetching documents', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="p-10">
    <h1 class="text-5xl font-extralight">
      {{ $t('views.manage_documents.title') }}
    </h1>

    <div class="mt-10 flex flex-col lg:flex-row gap-10 w-fit">
      <RouterLink
        to="/manage/documents/create"
        class="flex flex-row justify-center items-center w-full border-neutral-500 border-b-2 p-2 text-nowrap hover:bg-neutral-300"
      >
        <PlusIcon class="h-5 me-2" />
        {{ $t('views.manage_documents.create_button') }}
      </RouterLink>
      <RouterLink
        to="/manage/documents/statistics"
        class="flex flex-row justify-center items-center w-full border-neutral-500 border-b-2 p-2 text-nowrap hover:bg-neutral-300"
      >
        <ChartPieIcon class="h-5 me-2" />
        {{ $t('views.manage_documents.statistics_button') }}
      </RouterLink>
    </div>

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
      <ListFilter
        type="text"
        name="title"
        :placeholder="$t('views.documents.filters.title')"
      />
      <ListFilter
        type="date"
        name="date"
        :placeholder="$t('views.documents.filters.date')"
      />

      <div class="flex col-span-1 md:col-span-2 xl:col-span-1">
        <SearchButton />
      </div>
    </div>

    <div class="mt-10 flex flex-col gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <EmptyDataScreen :visible="state.documents.length === 0" />
      <DocumentManagementCard
        v-for="document in state.documents"
        :key="document.id"
        :document="document"
      />
    </div>
  </div>
</template>
