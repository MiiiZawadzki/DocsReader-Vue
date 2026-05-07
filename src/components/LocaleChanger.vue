<script setup>
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import { useI18n } from 'vue-i18n'

const { availableLocales } = useI18n()

const setLocale = function (event) {
  const selectedLocale = event.target.value

  if (availableLocales.includes(selectedLocale)) {
    localStorage.setItem('app-locale', selectedLocale)

    window.location.reload()
  }
}
</script>

<template>
  <div
    class="group relative inline-flex items-center text-sm text-neutral-700 hover:text-app-red focus-within:text-app-red transition-colors"
  >
    <select
      v-model="$i18n.locale"
      aria-label="Select language"
      class="appearance-none bg-transparent text-current cursor-pointer pl-3 pr-9 py-2 focus:outline-none"
      @change="setLocale($event)"
    >
      <option
        v-for="locale in $i18n.availableLocales"
        :key="`locale-${locale}`"
        :value="locale"
        class="bg-white text-neutral-800"
      >
        {{ locale.toUpperCase() }}
      </option>
    </select>
    <ChevronDownIcon
      class="absolute right-3 h-4 w-4 text-current pointer-events-none"
    />
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-neutral-300"
    ></span>
    <span
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-app-red origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-300 ease-out"
    ></span>
  </div>
</template>
