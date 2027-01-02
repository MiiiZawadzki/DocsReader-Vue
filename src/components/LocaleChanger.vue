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
    class="inline-flex items-center rounded-lg bg-border p-0.5"
  >
    <button
      v-for="locale in $i18n.availableLocales"
      :key="`locale-${locale}`"
      type="button"
      :aria-pressed="$i18n.locale === locale"
      @click="changeLocale(locale)"
      :class="[
        'rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
        $i18n.locale === locale
          ? 'bg-background text-foreground shadow-xs'
          : 'text-muted-foreground hover:text-foreground',
      ]"
    >
      {{ locale.toUpperCase() }}
    </button>
  </div>
</template>
