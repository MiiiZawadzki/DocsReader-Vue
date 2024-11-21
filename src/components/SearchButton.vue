<script setup>
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
</script>

<template>
	<button
		class="border rounded-lg p-3 bg-neutral-200 hover:bg-neutral-300 w-screen xl:w-fit flex flex-row justify-center items-center">
		<MagnifyingGlassIcon class="h-5 me-2" />
		{{ $t('views.documents.search_button') }}
	</button>
</template>
