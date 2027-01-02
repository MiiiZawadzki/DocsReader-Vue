<script setup>
import { useI18n } from 'vue-i18n'

const { availableLocales } = useI18n()

function changeLocale(selected) {
  if (availableLocales.includes(selected)) {
    localStorage.setItem('app-locale', selected)
    window.location.reload()
  }
}
</script>

<template>
  <div
    role="group"
    :aria-label="$t('views.menu.language_label')"
    class="inline-flex items-center gap-0.5 bg-neutral-100 rounded-full p-0.5"
  >
    <button
      v-for="locale in $i18n.availableLocales"
      :key="`locale-${locale}`"
      type="button"
      @click="changeLocale(locale)"
      :class="[
        'rounded-full px-3 py-1 text-xs font-medium transition tabular-nums focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red',
        $i18n.locale === locale
          ? 'bg-app-red text-white shadow-xs'
          : 'text-neutral-600 hover:text-app-red',
      ]"
    >
      {{ locale.toUpperCase() }}
    </button>
  </div>
</template>
