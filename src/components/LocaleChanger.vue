<script setup>
import { useI18n } from 'vue-i18n';

const { availableLocales } = useI18n();

const setLocale = function (event) {
	const selectedLocale = event.target.value;

	if (availableLocales.includes(selectedLocale)) {
		localStorage.setItem('app-locale', selectedLocale);
	}
}
</script>

<template>
	<div class="locale-changer flex m-3 h-fit">
		<select v-model="$i18n.locale" class="p-2 min-w-full rounded-md border cursor-pointer hover:border-gray-300" @change="setLocale($event)">
			<option v-for="locale in $i18n.availableLocales" :key="`locale-${locale}`" :value="locale">{{ locale }}
			</option>
		</select>
	</div>
</template>