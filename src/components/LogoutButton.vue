<script setup>
import { ArrowLeftStartOnRectangleIcon} from '@heroicons/vue/24/outline';
import { useAuthStore } from '@/stores/auth.store';

const authStore = useAuthStore();
</script>

<template>
	<a @click.prevent="authStore.logout()" class="flex border rounded-lg bg-gray-200 justify-center items-center h-fit m-3 px-3 py-2 cursor-pointer hover:bg-gray-300">
		<ArrowLeftStartOnRectangleIcon class="p-0 m-0 w-h h-5 me-1"/>
		<p>{{ $t('menu.items.logout') }}</p>
	</a>
</template>
