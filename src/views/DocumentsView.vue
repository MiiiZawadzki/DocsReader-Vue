<script setup>
import { reactive, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'

import ListFilter from '@/components/ListFilter.vue'
import DocumentCard from '@/components/DocumentCard.vue'
import SearchButton from '@/components/SearchButton.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import { ClockIcon } from '@heroicons/vue/24/outline'
import AppLink from '@/components/AppLink.vue'
import { onDocumentAssignmentChanged } from '@/composables/useGlobalRealtime'

const state = reactive({
  documents: [],
  isLoading: true,
  isError: false,
})

async function fetchDocuments() {
  try {
    const response = await axios.get(`/api/documents`)
    state.documents = response.data.documents
  } catch (error) {
    state.isError = true
    console.error('Error fetching documents', error)
  } finally {
    state.isLoading = false
  }
}

onMounted(fetchDocuments)

const unsubscribe = onDocumentAssignmentChanged((payload) => {
  if (payload.assigned) {
    fetchDocuments()
  } else if (Array.isArray(state.documents)) {
    state.documents = state.documents.filter((d) => d.id !== payload.documentUuid)
  }
})

onBeforeUnmount(unsubscribe)
</script>

<template>
  <div class="p-10">
    <h1 class="text-5xl font-extralight">{{ $t('views.documents.title') }}</h1>
    <div class="mt-5 flex flex-col lg:flex-row gap-5 w-fit">
      <AppLink :to="'/documents/history'">
        <ClockIcon class="h-5 me-2" />
        {{ $t('views.home.cards.history.title') }}
      </AppLink>
      <AppLink :to="'/documents/statistics'">
        <ClockIcon class="h-5 me-2" />
        {{ $t('views.home.cards.statistics.title') }}
      </AppLink>
    </div>
    <div class="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
      <ListFilter
        type="text"
        name="title"
        :placeholder="$t('views.documents.filters.title')"
      />
      <ListFilter
        type="text"
        name="description"
        :placeholder="$t('views.documents.filters.description')"
      />
      <ListFilter
        type="text"
        name="uploaded_by"
        :placeholder="$t('views.documents.filters.uploaded_by')"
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

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
      <LoadingScreen v-if="state.isLoading" />
      <ErrorScreen v-if="state.isError" />
      <EmptyDataScreen :visible="state.documents.length === 0" />
      <DocumentCard
        v-for="document in state.documents"
        :key="document.id"
        :document="document"
      />
    </div>
  </div>
</template>
