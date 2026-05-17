<script setup>
import {
  CheckIcon,
  ArrowRightIcon,
  DocumentCheckIcon,
} from '@heroicons/vue/24/outline'

defineProps({
  declaration: String,
  confirmButtonDisabled: Boolean,
  isRead: Boolean,
  date: String,
})
const emit = defineEmits(['confirm-btn-clicked'])

const confirmButtonClicked = () => {
  emit('confirm-btn-clicked')
}
</script>

<template>
  <div
    v-if="isRead"
    class="mt-8 relative overflow-hidden rounded-2xl bg-white ring-1 ring-emerald-200/60 shadow-sm"
  >
    <div
      aria-hidden="true"
      class="h-0.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400"
    ></div>

    <div
      class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 md:p-6"
    >
      <div class="flex items-center gap-3 min-w-0">
        <CheckIcon
          class="h-7 w-7 text-emerald-500 shrink-0"
          stroke-width="2.5"
        />
        <div class="min-w-0">
          <p
            class="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-600"
          >
            {{ $t('pdf_viewer.verified_label') }}
          </p>
          <p class="mt-0.5 text-sm font-medium text-neutral-900">
            {{ $t('pdf_viewer.document_confirmed') }}
          </p>
        </div>
      </div>

      <div
        class="flex items-center gap-1.5 text-xs text-neutral-500 md:text-right"
      >
        <span>{{ $t('pdf_viewer.confirmed_at') }}</span>
        <span class="font-medium text-neutral-800 tabular-nums">
          {{ date }}
        </span>
      </div>
    </div>
  </div>

  <div
    v-else
    class="mt-8 relative overflow-hidden rounded-2xl bg-white ring-1 ring-app-red/30 shadow-sm"
  >
    <div
      aria-hidden="true"
      class="h-0.5 bg-gradient-to-r from-app-red/60 via-app-red to-app-red/60"
    ></div>

    <div class="p-5 md:p-6">
      <div class="flex items-start gap-3">
        <DocumentCheckIcon
          class="h-7 w-7 text-app-red shrink-0"
          stroke-width="2"
        />
        <div class="min-w-0">
          <p
            class="text-[10px] font-semibold uppercase tracking-[0.2em] text-app-red"
          >
            {{ $t('pdf_viewer.action_required_label') }}
          </p>
          <p class="mt-0.5 text-sm font-medium text-neutral-900">
            {{ $t('pdf_viewer.declaration') }}
          </p>
        </div>
      </div>

      <p class="mt-4 text-sm md:text-base text-neutral-700 leading-relaxed">
        {{ declaration }}
      </p>

      <div class="mt-6">
        <button
          type="button"
          @click="confirmButtonClicked"
          :disabled="confirmButtonDisabled"
          class="group inline-flex items-center gap-2 rounded-full bg-app-red px-7 py-3 text-white shadow-sm transition hover:shadow-md hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2 disabled:bg-neutral-300 disabled:text-neutral-500 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {{ $t('pdf_viewer.confirm_button') }}
          <ArrowRightIcon
            class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-disabled:translate-x-0"
          />
        </button>
      </div>
    </div>
  </div>
</template>
