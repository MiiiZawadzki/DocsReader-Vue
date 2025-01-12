<script setup>
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/vue/24/outline'
import { onMounted, ref, onUnmounted } from 'vue';
import { usePdf } from '@/composables/usePdf';
import ErrorScreen from '@/components/ErrorScreen.vue'

const { loadPdf, renderPage } = usePdf();
const props = defineProps({
	pdf: Object
})

const actualPage = ref(1);
const totalPageNumber = ref(null);
const nextPageDelay = ref(null);
const hasDeclaration = ref(false);
const declaration = ref('');
const confirmButtonDisabled = ref(true);
let intervalId = null;
let pdf = null;
let canvas = null;
let isError = ref(false);

const startButtonDelay = () => {
	intervalId = setInterval(() => {
		if (nextPageDelay.value > 0) {
			nextPageDelay.value--;
		} else {
			clearInterval(intervalId);
		}
	}, 1000);
};

onMounted(async () => {
	try {
		canvas = document.getElementById('the-canvas');
		pdf = await loadPdf(props.pdf.fileUrl);
		nextPageDelay.value = props.pdf.delay;
		declaration.value = props.pdf.declaration;
		hasDeclaration.value = props.pdf.hasDeclaration;
		totalPageNumber.value = pdf.numPages;
		startButtonDelay();

		await renderPage(pdf, actualPage.value, canvas);
	} catch (error) {
		isError = true;
	}
});

onUnmounted(() => {
	clearInterval(intervalId);
});

const nextPage = async () => {
	if (actualPage.value < totalPageNumber.value) {
		actualPage.value++;
		clearInterval(intervalId);
		nextPageDelay.value = props.pdf.delay;
		startButtonDelay();
		if (actualPage.value === totalPageNumber.value) confirmButtonDisabled.value = false;
		await renderPage(pdf, actualPage.value, canvas);
	}
};

const prevPage = async () => {
	if (actualPage.value > 1) {
		actualPage.value--;
		clearInterval(intervalId);
		nextPageDelay.value = 0;
		await renderPage(pdf, actualPage.value, canvas);
	}
};

</script>

<template>
	<div v-if="isError">
		<ErrorScreen />
	</div>
	<div v-else>
		<div class="w-full p-1 bg-neutral-300 rounded">
			<div class="sticky top-16 md:top-0 flex items-center gap-2 bg-neutral-100 border rounded p-1 mb-1">
				<button class="border rounded p-2 hover:bg-neutral-300" @click="prevPage">
					<ArrowLeftIcon class="h-5" />
				</button>
				<button class="border rounded p-2 hover:bg-neutral-300" @click="nextPage" :disabled="nextPageDelay > 0">
					<ArrowRightIcon :class="[nextPageDelay > 0 ? 'hidden' : 'flex', 'h-5']" />
					<span :class="[nextPageDelay > 0 ? 'flex' : 'hidden', 'text-sm']">( {{ nextPageDelay }} )</span>
				</button>
				<p class="font-thin text-neutral-600">
					{{ $t('pdf_viewer.page') }}: {{ actualPage }} / {{ totalPageNumber }}
				</p>
			</div>
			<canvas id="the-canvas" class="max-w-full"></canvas>
		</div>
		<div class="mt-10 flex flex-col gap-3" v-if="hasDeclaration">
			<h3 class="text-lg md:text-xl text-neutral-600"><u>{{ $t('pdf_viewer.declaration') }}</u></h3>
			<p class="font-thin text-sm md:text-lg ">
				<i>
					{{ declaration }}
				</i>
			</p>
			<button class="border rounded bg-neutral-200 px-3 py-2 w-fit hover:bg-neutral-300"
				:disabled="confirmButtonDisabled">
				{{ $t('pdf_viewer.confirm_button') }}
			</button>
		</div>
	</div>
</template>

<style scoped>
button:disabled,
button[disabled] {
	background-color: #b1b1b1;
}
</style>