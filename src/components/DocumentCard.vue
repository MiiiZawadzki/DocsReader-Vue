<script setup>
import UserTag from './tags/UserTag.vue'
import DateTag from './tags/DateTag.vue'
import DocumentStatus from './DocumentStatus.vue'

const props = defineProps({
	document: Object
})

</script>

<template>
	<div class="border border-neutral-300 rounded-xl bg-neutral-200 p-5 h-fit shadow-lg">
		<div class="flex flex-col xl:flex-row justify-between">
			<h3 class="text-2xl">{{ document.name }}</h3>
			<DocumentStatus :read="document.status.read" :readDate="document.status.date" />
		</div>
		<div class="flex flex-row mb-2 gap-2">
			<UserTag :user="document.userTag" />
			<DateTag :date="document.dateTag" />
		</div>
		<div>
			{{ document.description }}
		</div>
		<div class="w-full lg:w-fit mt-2">
			<RouterLink :to="'/documents/'+document.id" class="flex justify-center border bg-neutral-300 hover:bg-neutral-400 rounded py-1 px-3 w-full">
				&rarr;
				{{ document.buttonText }}
			</RouterLink>
		</div>
	</div>
</template>
