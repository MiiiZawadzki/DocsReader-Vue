<script setup>
import { HomeIcon, DocumentIcon, CogIcon } from '@heroicons/vue/24/outline'
</script>

<template>
	<RouterLink to="/home" class="flex items-center p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-700">
		<HomeIcon class="h-4 md:h-6 me-2 md:me-0" /><span class="md:hidden">{{ $t('menu.items.home') }}</span>
	</RouterLink>
	<RouterLink to="/documents" class="flex items-center mt-8 p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-700">
		<DocumentIcon class="h-4 md:h-6 me-2 md:me-0" /><span class="md:hidden">{{ $t('menu.items.documents') }}</span>
	</RouterLink>
	<a href="#" class="flex items-center mt-8 p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-700">
		<CogIcon class="h-4 md:h-6 me-2 md:me-0" /><span class="md:hidden">{{ $t('menu.items.settings') }}</span>
	</a>
</template>
