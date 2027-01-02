<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  ExclamationTriangleIcon,
  TrashIcon,
  ArchiveBoxXMarkIcon,
  UsersIcon,
  DocumentTextIcon,
} from '@heroicons/vue/24/outline'
import UnderlineButton from '@/components/UnderlineButton.vue'

const props = defineProps({
  documentName: { type: String, default: '' },
  isDeleting: { type: Boolean, default: false },
})

const emit = defineEmits(['delete-document'])
const router = useRouter()

const confirmInput = ref('')
const canDelete = computed(
  () =>
    !!props.documentName &&
    confirmInput.value.trim() === props.documentName &&
    !props.isDeleting
)

const onCancel = () => {
  router.push('/manage/documents')
}
const onDelete = () => {
  if (!canDelete.value) return
  emit('delete-document')
}
</script>

<template>
  <div
    class="relative overflow-hidden rounded-2xl bg-white ring-1 ring-red-200/70 shadow-xs"
  >
    <!-- top accent strip -->
    <div
      aria-hidden="true"
      class="h-0.5 bg-linear-to-r from-red-400/60 via-red-500 to-red-400/60"
    ></div>

    <div class="p-6 md:p-8">
      <!-- Header: kicker + summary -->
      <div class="flex items-start gap-3">
        <ExclamationTriangleIcon
          class="h-7 w-7 text-red-500 shrink-0"
          stroke-width="2"
        />
        <div class="min-w-0">
          <p
            class="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-600"
          >
            {{ $t('views.manage_documents_document_delete.danger_label') }}
          </p>
          <p class="mt-0.5 text-sm font-medium text-neutral-900">
            {{
              $t('views.manage_documents_document_delete.consequences_title')
            }}
          </p>
        </div>
      </div>

      <!-- Document being deleted -->
      <div
        v-if="documentName"
        class="mt-5 inline-flex items-center gap-2 max-w-full rounded-xl bg-neutral-50 ring-1 ring-neutral-200 px-3 py-2 text-sm"
      >
        <DocumentTextIcon class="h-4 w-4 text-red-500 shrink-0" />
        <span class="text-[11px] uppercase tracking-wider text-neutral-400">
          {{ $t('views.manage_documents_document_delete.deleting_label') }}
        </span>
        <span class="text-neutral-800 font-medium truncate">
          {{ documentName }}
        </span>
      </div>

      <!-- Consequences list -->
      <ul class="mt-5 space-y-3 text-sm text-neutral-700">
        <li class="flex items-start gap-3">
          <ArchiveBoxXMarkIcon
            class="h-4 w-4 text-neutral-400 mt-0.5 shrink-0"
          />
          <span>
            {{ $t('views.manage_documents_document_delete.consequences.file') }}
          </span>
        </li>
        <li class="flex items-start gap-3">
          <UsersIcon class="h-4 w-4 text-neutral-400 mt-0.5 shrink-0" />
          <span>
            {{
              $t(
                'views.manage_documents_document_delete.consequences.assignments'
              )
            }}
          </span>
        </li>
      </ul>

      <!-- Type-to-confirm -->
      <div class="mt-8">
        <label
          for="confirm_name"
          class="block text-xs font-medium text-neutral-700"
        >
          {{ $t('views.manage_documents_document_delete.confirm_label') }}
        </label>
        <div
          v-if="documentName"
          class="mt-2 inline-block max-w-full select-all break-all rounded-lg bg-neutral-50 px-2.5 py-1 font-mono text-sm text-neutral-900 ring-1 ring-neutral-200 cursor-text"
          :title="documentName"
        >
          {{ documentName }}
        </div>
        <input
          id="confirm_name"
          v-model="confirmInput"
          type="text"
          autocomplete="off"
          spellcheck="false"
          :placeholder="
            $t('views.manage_documents_document_delete.confirm_placeholder', {
              name: documentName,
            })
          "
          class="confirm-input"
        />
      </div>

      <!-- Actions -->
      <div
        class="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
      >
        <UnderlineButton type="button" :disabled="isDeleting" @click="onCancel">
          {{ $t('views.manage_documents_document_delete.cancel_button') }}
        </UnderlineButton>

        <button
          type="button"
          @click="onDelete"
          :disabled="!canDelete"
          class="group relative inline-flex items-center gap-1.5 bg-transparent px-3 py-2 text-sm text-red-600 hover:text-red-700 focus-within:text-red-700 transition-colors focus:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
        >
          <span
            v-if="isDeleting"
            aria-hidden="true"
            class="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
          ></span>
          <TrashIcon v-else class="h-4 w-4" />
          {{
            $t('views.manage_documents_document_delete.delete_forever_button')
          }}
          <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-neutral-300"
          ></span>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-red-500 origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-300 ease-out"
          ></span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.confirm-input {
  margin-top: 0.75rem;
  width: 100%;
  background-color: white;
  border-radius: 0.625rem;
  padding: 0.625rem 0.875rem;
  font-size: 0.875rem;
  color: rgb(23 23 23);
  box-shadow: inset 0 0 0 1px rgb(229 229 229);
  transition: box-shadow 150ms ease;
}
.confirm-input::placeholder {
  color: rgb(163 163 163);
}
.confirm-input:hover {
  box-shadow: inset 0 0 0 1px rgb(212 212 212);
}
.confirm-input:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px rgb(239 68 68);
}
</style>
