<script setup>
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline';
</script>

<template>
	<a class="flex border rounded-lg bg-gray-200 justify-center items-center h-fit m-3 px-3 py-2" href="">
		<ArrowRightStartOnRectangleIcon class="p-0 m-0 w-h h-5 me-1" />
		<p>{{ $t('menu.items.logout') }}</p>
	</a>
</template>
