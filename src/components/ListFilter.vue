<script setup>
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/vue/24/outline';

defineProps({
	type: String,
	name: String,
	placeholder: String
})
</script>

<template>
	<div class="flex">
		<input :type=type :name=name :placeholder=placeholder class="border rounded-lg w-screen p-2">
		<div class="flex flex-col ms-2 gap-1">
			<button class="border rounded p-1 bg-neutral-200 hover:bg-neutral-300">
				<ArrowUpIcon class="h-3" />
			</button>
			<button class="border rounded p-1 bg-neutral-200 hover:bg-neutral-300">
				<ArrowDownIcon class="h-3" />
			</button>
		</div>
	</div>
</template>
