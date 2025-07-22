<script setup>
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import { useI18n } from 'vue-i18n'

const { availableLocales } = useI18n()

const setLocale = function (event) {
  const selectedLocale = event.target.value

  if (availableLocales.includes(selectedLocale)) {
    localStorage.setItem('app-locale', selectedLocale)
  }
}
</script>

<template>
  <div
    class="relative justify-center md:w-fit h-fit m-3 text-neutral-200 md:text-neutral-800"
  >
    <select
      v-model="$i18n.locale"
      class="appearance-none w-full h-fit bg-transparent border-b-2 border-neutral-500 px-3 py-1 pr-10 text-nowrap cursor-pointer hover:bg-neutral-600 md:hover:bg-neutral-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-neutral-800 md:focus:ring-offset-neutral-100 focus:ring-blue-500 rounded-sm"
      @change="setLocale($event)"
    >
      <option
        v-for="locale in $i18n.availableLocales"
        :key="`locale-${locale}`"
        :value="locale"
        class="bg-white text-neutral-800 uppercase"
      >
        {{ locale.toUpperCase() }}
      </option>
    </select>

    <div class="absolute right-2 top-2">
      <ChevronDownIcon class="h-4 w-4" />
    </div>
  </div>
</template>
