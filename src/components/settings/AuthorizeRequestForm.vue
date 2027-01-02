<script setup>
import { ref, computed } from 'vue'
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  ArrowRightIcon,
} from '@heroicons/vue/24/outline'
import UnderlineButton from '@/components/UnderlineButton.vue'

defineProps({
  errors: Array,
})

const passwordVerification = ref('')

const emit = defineEmits(['cancel-btn-clicked', 'authorize-btn-clicked'])

const canAuthorize = computed(() => passwordVerification.value.length > 0)

const cancelClicked = () => emit('cancel-btn-clicked')
const authorizeClicked = () => {
  if (!canAuthorize.value) return
  emit('authorize-btn-clicked', passwordVerification.value)
}
</script>

<template>
  <div
    class="relative overflow-hidden rounded-2xl bg-white ring-1 ring-app-red/30 shadow-xs max-w-xl"
  >
    <div
      aria-hidden="true"
      class="h-0.5 bg-linear-to-r from-app-red/60 via-app-red to-app-red/60"
    ></div>

    <div class="p-6 md:p-8">
      <div class="flex items-start gap-3">
        <ShieldCheckIcon
          class="h-7 w-7 text-app-red shrink-0"
          stroke-width="2"
        />
        <div class="min-w-0">
          <p
            class="text-[10px] font-semibold uppercase tracking-[0.2em] text-app-red"
          >
            {{ $t('views.settings.authorization.title') }}
          </p>
          <p class="mt-0.5 text-sm font-medium text-neutral-900">
            {{ $t('views.settings.authorization.subtitle') }}
          </p>
        </div>
      </div>

      <div
        v-if="errors?.length"
        class="mt-5 flex items-start gap-3 rounded-xl bg-red-50 ring-1 ring-red-200/70 px-4 py-3"
        role="alert"
      >
        <ExclamationTriangleIcon
          class="h-5 w-5 text-red-600 mt-0.5 shrink-0"
          stroke-width="2"
        />
        <ul class="text-sm text-red-800 space-y-0.5">
          <li v-for="error in errors" :key="error">{{ error }}</li>
        </ul>
      </div>

      <div class="mt-6">
        <label for="auth_password" class="form-label">
          {{ $t('views.settings.authorization.password_name') }}
        </label>
        <input
          id="auth_password"
          v-model="passwordVerification"
          type="password"
          autocomplete="current-password"
          class="form-input mt-2"
          :placeholder="$t('views.settings.authorization.password_placeholder')"
          @keydown.enter="authorizeClicked"
        />
        <small class="form-help">
          {{ $t('views.settings.authorization.password_description') }}
        </small>
      </div>

      <div
        class="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
      >
        <UnderlineButton type="button" @click="cancelClicked">
          {{ $t('views.settings.authorization.cancel') }}
        </UnderlineButton>

        <button
          type="button"
          @click="authorizeClicked"
          :disabled="!canAuthorize"
          class="group inline-flex items-center gap-2 rounded-full bg-app-red px-7 py-3 text-white shadow-xs transition hover:shadow-md hover:-translate-y-0.5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2 disabled:bg-neutral-300 disabled:text-neutral-500 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {{ $t('views.settings.authorization.authorize') }}
          <ArrowRightIcon
            class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-disabled:translate-x-0"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgb(38 38 38);
}
.form-input {
  width: 100%;
  background-color: white;
  border-radius: 0.625rem;
  padding: 0.625rem 0.875rem;
  font-size: 0.875rem;
  color: rgb(23 23 23);
  box-shadow: inset 0 0 0 1px rgb(229 229 229);
  transition: box-shadow 150ms ease;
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
