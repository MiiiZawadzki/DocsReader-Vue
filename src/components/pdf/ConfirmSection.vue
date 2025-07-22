<script setup>
import { DocumentCheckIcon } from '@heroicons/vue/24/outline'

let props = defineProps({
  declaration: String,
  confirmButtonDisabled: Boolean,
  isRead: Boolean,
  date: String,
})
const emit = defineEmits(['confirm-btn-clicked'])

const confirmButtonClicked = async () => {
  emit('confirm-btn-clicked')
}
</script>

<template>
  <div v-if="isRead" class="border rounded mt-4 p-4 w-full bg-green-50">
    <div class="flex items-center text-green-800">
      <DocumentCheckIcon class="h-6 mr-2" />
      <h2 class="text-xl">
        {{ $t('pdf_viewer.document_confirmed') }}
      </h2>
    </div>
    <small class="text-neutral-900">
      {{ $t('pdf_viewer.confirmed_at') }}
      <strong>{{ date }}</strong>
    </small>
  </div>
  <div v-else class="mt-10 flex flex-col gap-3">
    <h3 class="text-lg md:text-xl text-neutral-600">
      <u>{{ $t('pdf_viewer.declaration') }}</u>
    </h3>
    <p class="font-thin text-sm md:text-lg">
      <i>
        {{ declaration }}
      </i>
    </p>
    <button
      v-on:click="confirmButtonClicked"
      class="flex flex-row justify-center items-center bg-neutral-200 text-neutral-800 w-fit h-fit border-neutral-500 cursor-pointer border-b-2 px-3 py-2 text-nowrap hover:bg-neutral-300"
      :disabled="confirmButtonDisabled"
    >
      {{ $t('pdf_viewer.confirm_button') }}
    </button>
  </div>
</template>

<style scoped>
button:disabled,
button[disabled] {
  background-color: #b1b1b1;
}
</style>
