<script setup>
defineProps({
	cardLink: String
})
</script>

<template>
	<RouterLink
		class="flex flex-col bg-gray-200 hover:bg-gray-300 rounded-lg items-start justify-start p-8 m-8 shadow-lg" :to=cardLink>
		<slot></slot>
	</RouterLink>
</template>
