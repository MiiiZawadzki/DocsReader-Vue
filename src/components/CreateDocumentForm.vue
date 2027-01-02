<script setup>
import FileUpload from '@/components/FileUpload.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import axios from 'axios'
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowRightIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

const { t } = useI18n()

const document = ref({
  title: '',
  description: '',
  requires_confirmation: false,
  declaration: '',
  delay: 0,
  date_from: '',
  date_to: '',
  file: null,
})

const onFileSelected = (selectedFile) => {
  document.value.file = selectedFile
}

const errors = ref([])
const success = ref('')
const submitting = ref(false)
const canSubmit = computed(
  () =>
    !!document.value.title &&
    !!document.value.description &&
    !!document.value.file &&
    !submitting.value
)

const submit = async () => {
  try {
    errors.value = []
    success.value = ''
    submitting.value = true

    const bodyFormData = new FormData()
    bodyFormData.append('title', document.value.title)
    bodyFormData.append('description', document.value.description)
    bodyFormData.append(
      'requires_confirmation',
      document.value.requires_confirmation ? '1' : '0'
    )
    bodyFormData.append('declaration', document.value.declaration)
    bodyFormData.append('delay', document.value.delay)
    bodyFormData.append('date_from', document.value.date_from)
    bodyFormData.append('date_to', document.value.date_to)
    bodyFormData.append('file', document.value.file)
    const response = await axios.post('/api/documents', bodyFormData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    success.value = response.data.message
  } catch (error) {
    if (error?.response?.data?.message) {
      errors.value.push(error.response.data.message)
    } else {
      errors.value.push(t('errors.auth'))
    }
  } finally {
    submitting.value = false
  }
}

const reset = () => {
  document.value = {
    title: '',
    description: '',
    requires_confirmation: false,
    declaration: '',
    delay: 0,
    date_from: '',
    date_to: '',
    file: null,
  }
  errors.value = []
  success.value = ''
}
</script>

<template>
  <!-- Success / error toasts -->
  <div
    v-if="success"
    class="mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 ring-1 ring-emerald-200/60 px-4 py-3"
    role="status"
  >
    <CheckCircleIcon
      class="h-5 w-5 text-emerald-600 mt-0.5 shrink-0"
      stroke-width="2"
    />
    <p class="text-sm text-emerald-800">{{ success }}</p>
    <button
      type="button"
      @click="success = ''"
      class="ms-auto text-emerald-700/70 hover:text-emerald-900"
      aria-label="Dismiss"
    >
      <XMarkIcon class="h-4 w-4" />
    </button>
  </div>

  <div
    v-if="errors.length"
    class="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 ring-1 ring-red-200/70 px-4 py-3"
    role="alert"
  >
    <ExclamationTriangleIcon
      class="h-5 w-5 text-red-600 mt-0.5 shrink-0"
      stroke-width="2"
    />
    <ul class="text-sm text-red-800 space-y-0.5">
      <li v-for="error in errors" :key="error">{{ error }}</li>
    </ul>
    <button
      type="button"
      @click="errors = []"
      class="ms-auto text-red-700/70 hover:text-red-900"
      aria-label="Dismiss"
    >
      <XMarkIcon class="h-4 w-4" />
    </button>
  </div>

  <form
    @submit.prevent="submit"
    enctype="multipart/form-data"
    class="divide-y divide-neutral-200/70"
  >
    <!-- Section: Basics -->
    <section class="py-8 first:pt-0">
      <header class="mb-5">
        <p
          class="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400"
        >
          {{ $t('views.manage_documents.create.sections.basics') }}
        </p>
        <p class="mt-1 text-sm text-neutral-500">
          {{ $t('views.manage_documents.create.sections.basics_help') }}
        </p>
      </header>

      <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div class="flex flex-col">
          <label for="title" class="form-label">
            {{ $t('views.manage_documents.create.fields.title.name') }}
          </label>
          <input
            id="title"
            type="text"
            class="form-input"
            v-model="document.title"
            :placeholder="
              $t('views.manage_documents.create.fields.title.placeholder')
            "
            required
          />
          <small class="form-help">
            {{ $t('views.manage_documents.create.fields.title.help') }}
          </small>
        </div>

        <div class="flex flex-col">
          <label for="description" class="form-label">
            {{ $t('views.manage_documents.create.fields.description.name') }}
          </label>
          <textarea
            id="description"
            rows="3"
            class="form-input resize-y"
            v-model="document.description"
            :placeholder="
              $t('views.manage_documents.create.fields.description.placeholder')
            "
            required
          ></textarea>
          <small class="form-help">
            {{ $t('views.manage_documents.create.fields.description.help') }}
          </small>
        </div>

        <div class="flex flex-col xl:col-span-2">
          <label class="form-label">
            {{ $t('views.manage_documents.create.fields.file.name') }}
          </label>
          <FileUpload
            @file-selected="onFileSelected"
            :root-file="document.file"
          />
        </div>
      </div>
    </section>

    <!-- Section: Reading rules -->
    <section class="py-8">
      <header class="mb-5">
        <p
          class="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400"
        >
          {{ $t('views.manage_documents.create.sections.rules') }}
        </p>
        <p class="mt-1 text-sm text-neutral-500">
          {{ $t('views.manage_documents.create.sections.rules_help') }}
        </p>
      </header>

      <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div class="flex flex-col xl:col-span-2">
          <label
            class="block p-4 rounded-xl border transition-colors cursor-pointer"
            :class="
              document.requires_confirmation
                ? 'bg-app-red/5 border-app-red/20'
                : 'bg-white border-neutral-200 hover:border-neutral-300'
            "
          >
            <div class="flex items-center gap-3">
              <div class="relative flex items-center">
                <input
                  id="requires_confirmation"
                  type="checkbox"
                  class="peer sr-only"
                  v-model="document.requires_confirmation"
                />
                <div
                  class="h-5 w-5 rounded-sm border-2 transition-all duration-150 flex items-center justify-center"
                  :class="
                    document.requires_confirmation
                      ? 'bg-app-red border-app-red'
                      : 'bg-white border-neutral-300 peer-hover:border-neutral-400'
                  "
                >
                  <svg
                    v-if="document.requires_confirmation"
                    class="h-3.5 w-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="3"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <span
                class="text-sm font-semibold text-neutral-900 transition-colors"
                :class="document.requires_confirmation ? 'text-app-red' : ''"
              >
                {{
                  $t(
                    'views.manage_documents.create.fields.requires_confirmation.name'
                  )
                }}
              </span>
            </div>
            <small
              class="block mt-1 ms-8 text-xs text-neutral-500 leading-relaxed"
            >
              {{
                $t(
                  'views.manage_documents.create.fields.requires_confirmation.help'
                )
              }}
            </small>
          </label>

          <div
            v-if="document.requires_confirmation"
            class="mt-3 ms-8 ps-4 border-s-2 border-app-red/20 flex flex-col transition-all duration-300 ease-out"
          >
            <label for="declaration" class="form-label">
              {{ $t('views.manage_documents.create.fields.declaration.name') }}
            </label>
            <textarea
              id="declaration"
              rows="3"
              class="form-input resize-y"
              v-model="document.declaration"
              :placeholder="
                $t(
                  'views.manage_documents.create.fields.declaration.placeholder'
                )
              "
            ></textarea>
            <small class="form-help">
              {{ $t('views.manage_documents.create.fields.declaration.help') }}
            </small>
          </div>
        </div>

        <div class="flex flex-col">
          <label for="delay" class="form-label">
            {{ $t('views.manage_documents.create.fields.delay.name') }}
          </label>
          <input
            id="delay"
            type="number"
            min="0"
            class="form-input w-full xl:w-48 tabular-nums"
            v-model="document.delay"
            :placeholder="
              $t('views.manage_documents.create.fields.delay.placeholder')
            "
          />
          <small class="form-help">
            {{ $t('views.manage_documents.create.fields.delay.help') }}
          </small>
        </div>
      </div>
    </section>

    <!-- Section: Visibility window -->
    <section class="py-8">
      <header class="mb-5">
        <p
          class="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400"
        >
          {{ $t('views.manage_documents.create.sections.visibility') }}
        </p>
        <p class="mt-1 text-sm text-neutral-500">
          {{ $t('views.manage_documents.create.sections.visibility_help') }}
        </p>
      </header>

      <div class="flex flex-col">
        <div class="flex flex-wrap items-end gap-x-3 gap-y-4">
          <div class="flex flex-col">
            <label for="date_from" class="form-label">
              {{ $t('views.manage_documents.create.fields.date_from.name') }}
            </label>
            <input
              id="date_from"
              type="date"
              class="form-input w-44 tabular-nums"
              v-model="document.date_from"
            />
          </div>
          <span
            aria-hidden="true"
            class="select-none pb-3 text-sm text-neutral-300"
          >
            →
          </span>
          <div class="flex flex-col">
            <label for="date_to" class="form-label">
              {{ $t('views.manage_documents.create.fields.date_to.name') }}
            </label>
            <input
              id="date_to"
              type="date"
              class="form-input w-44 tabular-nums"
              v-model="document.date_to"
            />
          </div>
        </div>
        <small class="form-help">
          {{ $t('views.manage_documents.create.fields.date_range.help') }}
        </small>
      </div>
    </section>

    <!-- Actions -->
    <div class="flex flex-col-reverse sm:flex-row sm:items-center gap-3 pt-8">
      <button
        type="button"
        @click="reset"
        class="inline-flex items-center justify-center text-sm text-neutral-500 hover:text-neutral-800 transition-colors px-3 py-2"
      >
        {{ $t('views.manage_documents.create.discard_button') }}
      </button>
      <div class="sm:ms-auto">
        <button
          type="submit"
          :disabled="!canSubmit"
          class="group inline-flex items-center gap-2 rounded-full bg-app-red px-7 py-3 text-white shadow-xs transition hover:shadow-md hover:-translate-y-0.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2 disabled:bg-neutral-300 disabled:text-neutral-500 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {{ $t('views.manage_documents.create.create_button') }}
          <ArrowRightIcon
            class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-disabled:translate-x-0"
          />
        </button>
      </div>
    </div>
  </form>
</template>

<style scoped>
.form-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgb(38 38 38);
  margin-bottom: 0.375rem;
}
.form-input {
  width: 100%;
  background-color: white;
  border-radius: 0.625rem;
  padding: 0.625rem 0.875rem;
  font-size: 0.875rem;
  color: rgb(23 23 23);
  box-shadow: inset 0 0 0 1px rgb(229 229 229);
  transition:
    box-shadow 150ms ease,
    background-color 150ms ease;
}
.form-input::placeholder {
  color: rgb(163 163 163);
}
.form-input:hover {
  box-shadow: inset 0 0 0 1px rgb(212 212 212);
}
.form-input:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px #c72772;
}
.form-help {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: rgb(115 115 115);
}
</style>
