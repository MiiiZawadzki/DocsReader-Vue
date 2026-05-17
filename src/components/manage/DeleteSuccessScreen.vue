<script setup>
import { CheckIcon, ArrowRightIcon } from '@heroicons/vue/24/outline'

defineProps({
  countdown: Number,
})

defineEmits(['back-now'])
</script>

<template>
  <div
    class="relative overflow-hidden rounded-2xl bg-white ring-1 ring-emerald-200/60 shadow-sm"
  >
    <div
      aria-hidden="true"
      class="h-0.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400"
    ></div>

    <div
      class="flex flex-col gap-4 p-6 md:p-8 md:flex-row md:items-center md:justify-between"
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
            {{ $t('general.success') }}
          </p>
          <p class="mt-0.5 text-sm font-medium text-neutral-900">
            {{ $t('views.manage_documents_document_delete.success_title') }}
          </p>
          <p class="mt-1 text-xs text-neutral-500">
            {{
              $t('views.manage_documents_document_delete.success_description', {
                seconds: countdown,
              })
            }}
          </p>
        </div>
      </div>

      <button
        type="button"
        @click="$emit('back-now')"
        class="group inline-flex items-center gap-2 self-start md:self-auto text-sm text-neutral-600 hover:text-app-red transition-colors"
      >
        {{ $t('views.manage_documents_document_delete.back_now') }}
        <ArrowRightIcon
          class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>
    </div>
  </div>
</template>
