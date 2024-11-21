<script setup>
import { CalendarDaysIcon } from '@heroicons/vue/24/outline';
defineProps({
	date: String
})
</script>

<template>
	<small class="me-2 flex flex-row justify-start items-center">
		<CalendarDaysIcon class="h-4 me-1" />
		{{ date }}
	</small>
</template>
