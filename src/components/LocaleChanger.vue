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
    class="flex flex-row items-center md:w-fit h-fit m-3 md:mx-0 text-neutral-800"
  >
    <select
      v-model="$i18n.locale"
      class="appearance-none w-full h-fit bg-neutral-100 hover:bg-neutral-300 border-b-2 border-neutral-500 px-3 py-2 pr-10 text-nowrap cursor-pointer"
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

    <div class="" style="position: relative; right: 20px">
      <ChevronDownIcon class="h-4 w-4" />
    </div>
  </div>
</template>
