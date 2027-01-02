<script setup>
import { ref, computed } from 'vue'
import {
  CheckIcon,
  ArrowRightIcon,
  DocumentCheckIcon,
  ClipboardDocumentIcon,
} from '@heroicons/vue/24/outline'

const props = defineProps({
  declaration: String,
  confirmButtonDisabled: Boolean,
  isRead: Boolean,
  date: String,
  certificateId: {
    type: String,
    default: null,
  },
  engagementBlocker: {
    type: Object,
    default: null,
  },
})
const emit = defineEmits(['confirm-btn-clicked'])

const justCopied = ref(false)

const displayCertificateId = computed(() =>
  props.certificateId ? `DR-${props.certificateId}` : null,
)

const copyCertificate = async () => {
  if (!displayCertificateId.value) return
  try {
    await navigator.clipboard.writeText(displayCertificateId.value)
    justCopied.value = true
    setTimeout(() => (justCopied.value = false), 1500)
  } catch (e) {
    // Clipboard API can fail in non-secure contexts; the ID is still visible.
  }
}

const confirmButtonClicked = () => {
  emit('confirm-btn-clicked')
}
</script>

<template>
  <div
    v-if="isRead"
    class="mt-8 relative overflow-hidden rounded-2xl bg-white ring-1 ring-emerald-200/60 shadow-xs"
  >
    <div
      aria-hidden="true"
      class="h-0.5 bg-linear-to-r from-emerald-400 via-emerald-500 to-emerald-400"
    ></div>

    <div class="p-5 md:p-6">
      <div
        class="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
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

      <div
        v-if="displayCertificateId"
        class="mt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 rounded-xl bg-emerald-50/50 ring-1 ring-emerald-100 p-4"
      >
        <div class="min-w-0">
          <p
            class="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700"
          >
            {{ $t('pdf_viewer.certificate_label') }}
          </p>
          <p
            class="mt-1 font-mono text-sm tabular-nums text-neutral-900 break-all select-all"
          >
            {{ displayCertificateId }}
          </p>
        </div>
        <button
          type="button"
          @click="copyCertificate"
          class="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full bg-white ring-1 ring-emerald-200 px-3 py-1.5 text-xs text-emerald-700 hover:bg-emerald-100 transition"
        >
          <ClipboardDocumentIcon class="h-4 w-4" />
          {{
            justCopied
              ? $t('pdf_viewer.certificate_copied')
              : $t('pdf_viewer.certificate_copy')
          }}
        </button>
      </div>
    </div>
  </div>

  <div
    v-else
    class="mt-8 relative overflow-hidden rounded-2xl bg-white ring-1 ring-app-red/30 shadow-xs"
  >
    <div
      aria-hidden="true"
      class="h-0.5 bg-linear-to-r from-app-red/60 via-app-red to-app-red/60"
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

      <p class="mt-4 text-sm md:text-base text-neutral-700 leading-relaxed md:leading-6">
        {{ declaration }}
      </p>

      <div
        v-if="engagementBlocker"
        role="status"
        aria-live="polite"
        class="mt-5 rounded-xl bg-app-red/5 ring-1 ring-app-red/20 p-4 text-sm text-app-red"
      >
        <p v-if="engagementBlocker.message" class="text-neutral-700">
          {{ engagementBlocker.message }}
        </p>
        <template v-else>
          <p class="font-semibold">
            {{ $t('pdf_viewer.engagement_required_title') }}
          </p>
          <p class="mt-1 text-neutral-700">
            {{ $t('pdf_viewer.engagement_required_intro') }}
          </p>
          <p class="mt-2 text-neutral-700 tabular-nums">
            {{
              $t('pdf_viewer.engagement_pages_remaining', {
                pages: engagementBlocker.missingPages.join(', '),
              })
            }}
          </p>
          <p
            v-if="engagementBlocker.minSeconds"
            class="text-neutral-500 tabular-nums"
          >
            {{
              $t('pdf_viewer.engagement_min_seconds', {
                seconds: engagementBlocker.minSeconds,
              })
            }}
          </p>
        </template>
      </div>

      <div class="mt-6">
        <button
          type="button"
          @click="confirmButtonClicked"
          :disabled="confirmButtonDisabled"
          class="group inline-flex items-center gap-2 rounded-full bg-app-red px-7 py-3 text-white shadow-xs transition hover:shadow-md hover:-translate-y-0.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2 disabled:bg-neutral-300 disabled:text-neutral-500 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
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
