<script setup>
import { NoSymbolIcon } from '@heroicons/vue/24/outline';

defineProps({
	title: String,
	subtitle: String,
	visible: Boolean
})
</script>

<template>
	<div v-if="visible"
		class="flex col-span-full justify-center flex-col items-center text-center p-6 w-full bg-white shadow-lg  rounded-lg">
		<div class="p-10">
			<h1 class="text-2xl flex justify-center items-center text-neutral-600">
				<NoSymbolIcon class="h-6 flex me-2" />
				{{ title ?? $t('screens.empty.title') }}
			</h1>
			<p class="text-neutral-700 mt-4">
				{{ subtitle ?? $t('screens.empty.subtitle') }}
			</p>
		</div>
	</div>
</template>
