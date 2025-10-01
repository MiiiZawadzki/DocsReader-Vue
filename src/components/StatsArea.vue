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
    class="bg-gray-200 rounded-lg shadow-lg last:odd:col-span-full xl:last:odd:col-span-1"
  >
    <div>
      <div class="p-5">
        <h3 class="text-xl">{{ name }}</h3>
        <small class="text-gray-600">
          {{ description }}
        </small>
      </div>
      <div>
        <StatsLoader v-if="state.isLoading" />
        <ChartErrorScreen v-if="state.isError" />

        <h3
          class="px-5 pb-5 text-5xl w-full text-center"
          v-if="!state.isLoading && !state.isError"
        >
          <pre><RowValue :value="rounded" /></pre>
        </h3>
      </div>
    </div>
  </div>
</template>
