<script setup>
import MenuItems from '@/components/MenuItems.vue'
import { Bars3Icon } from '@heroicons/vue/24/solid'
import { ref } from 'vue';
import LocaleChanger from '@/components/LocaleChanger.vue'

const isOpen = ref(false);

const toggle = () => { isOpen.value = !isOpen.value };

</script>

<template>
	<div class="flex md:hidden items-center justify-between h-16 bg-neutral-800 border-b border-gray-200">
		<div class="flex min-w-full justify-between items-center px-4">
			<button class="text-gray-500" @click="toggle">
				<Bars3Icon class="w-10 h-10" />
			</button>
			<LocaleChanger />
		</div>
	</div>

	<div :class="[isOpen ? 'block p-5 rounded mt-16' : 'hidden', 'fixed w-80 lg:w-auto bg-neutral-800  md:hidden']">
		<MenuItems />
	</div>

</template>
