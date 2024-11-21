<script setup>
import { DocumentCheckIcon, DocumentMinusIcon } from '@heroicons/vue/24/outline';

defineProps({
	read: Boolean,
	readDate: String
})
</script>

<template>
	<div class="flex flex-row items-center">
		<DocumentCheckIcon v-if=read class="h-6 me-2" />
		<DocumentMinusIcon v-else class="h-6 me-2" />
		<div class="p-1" v-if=read>
			<small class="text-xs"> {{ readDate }}</small>
		</div>
	</div>
</template>
