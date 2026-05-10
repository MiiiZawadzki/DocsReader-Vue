<script setup>
import axios from 'axios'
import { onMounted, onUnmounted, reactive } from 'vue'
import StatsLoader from './StatsLoader.vue'
import ChartErrorScreen from './ChartErrorScreen.vue'
import { animate, useMotionValue, useTransform, RowValue } from 'motion-v'

const props = defineProps({
  name: {
    type: String,
    required: true,
    default: '',
  },
  description: {
    type: String,
    required: true,
    default: '',
  },
  url: {
    type: String,
    required: true,
    default: '',
  },
  isDecimal: {
    type: Boolean,
    required: false,
    default: false,
  },
})

const count = useMotionValue(0)
const rounded = useTransform(() =>
  props.isDecimal
    ? Math.round((count.get() + Number.EPSILON) * 100) / 100
    : Math.round(count.get())
)

let controls

const state = reactive({
  value: '',
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(props.url)
    state.value = response.data.value
    controls = animate(count, state.value, { duration: 1.2 })
  } catch (error) {
    state.isError = true
    console.error('Error fetching statistics data', error)
  } finally {
    state.isLoading = false
  }
})

onUnmounted(() => {
  controls?.stop()
})
</script>

<template>
  <div
    class="bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md last:odd:col-span-full xl:last:odd:col-span-1"
  >
    <p class="text-xs font-medium uppercase tracking-[0.15em] text-neutral-500">
      {{ name }}
    </p>
    <div class="mt-2 min-h-[3.5rem]">
      <StatsLoader v-if="state.isLoading" />
      <ChartErrorScreen v-else-if="state.isError" />
      <p
        v-else
        class="text-5xl font-extralight tabular-nums leading-none text-neutral-900"
      >
        <RowValue :value="rounded" />
      </p>
    </div>
    <p class="mt-3 text-xs text-neutral-500 leading-relaxed">
      {{ description }}
    </p>
  </div>
</template>
