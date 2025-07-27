<script setup>
import { reactive, onMounted } from 'vue'
import axios from 'axios'

import ListFilter from '@/components/ListFilter.vue'
import SearchButton from '@/components/SearchButton.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import HistoryDocumentCard from '@/components/HistoryDocumentCard.vue'
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import AppLink from '@/components/AppLink.vue'

const state = reactive({
  documents: {},
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(`/api/documents/history`)
    state.documents = response.data.history
  } catch (error) {
    state.isError = true
    console.error('Error fetching documents', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <div class="ml-8 md:mt-0 mt-5">
    <AppLink :to="'/documents'">
      <ArrowLeftIcon class="h-5 me-2" />
      {{ $t('views.home.cards.documents.title') }}
    </AppLink>
  </div>
  <div class="p-10">
    <h1 class="text-5xl font-extralight">{{ $t('views.history.title') }}</h1>

    <div class="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
      <ListFilter
        type="text"
        name="title"
        :placeholder="$t('views.history.filters.title')"
      />
      <ListFilter
        type="text"
        name="description"
        :placeholder="$t('views.history.filters.description')"
      />
      <ListFilter
        type="text"
        name="uploaded_by"
        :placeholder="$t('views.history.filters.uploaded_by')"
      />
      <ListFilter
        type="date"
        name="date"
        :placeholder="$t('views.history.filters.date')"
      />

      <div class="flex col-span-1 md:col-span-2 xl:col-span-1">
        <SearchButton />
      </div>
    </div>

    <div class="mt-10 grid gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <EmptyDataScreen :visible="state.documents.length === 0" />
      <HistoryDocumentCard
        v-for="document in state.documents"
        :key="document.id"
        :document="document"
      />
    </div>
  </div>
</template>
