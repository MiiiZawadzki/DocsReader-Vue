<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'
import * as d3 from 'd3'
import axios from 'axios'
import ChartLoader from './ChartLoader.vue'
import ChartErrorScreen from './ChartErrorScreen.vue'
import ChartEmptyScreen from './ChartEmptyScreen.vue'

const props = defineProps({
  url: {
    type: String,
    required: true,
  },
})

const state = reactive({
  stats: [],
  isLoading: true,
  isError: false,
})

const chartContainer = ref(null)
const width = ref(700)
const height = ref(450)

function parseChartData(payload) {
  if (Array.isArray(payload?.chart_data)) return payload.chart_data
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload)) return payload
  return []
}

let resizeObserver
onMounted(async () => {
  try {
    const response = await axios.get(props.url)
    state.stats = parseChartData(response.data)
  } catch (error) {
    state.isError = true
    console.error('Error fetching statistics data', error)
  } finally {
    state.isLoading = false
  }

  if (chartContainer.value) {
    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) {
        width.value = entry.contentRect.width
        height.value = entry.contentRect.height
      }
    })
    resizeObserver.observe(chartContainer.value)
  }
})

onUnmounted(() => {
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
})

const radius = computed(() => Math.min(width.value, height.value) / 2)

const colorScale = d3
  .scaleOrdinal()
  .range(['#DC6ACF', '#745C97', '#39375B', '#F5B0CB', '#C4BBB8', '#88D18A'])

const total = computed(() =>
  state.stats.reduce((sum, d) => sum + (Number(d?.value) || 0), 0)
)

const arcs = computed(() => {
  if (!state.stats.length || width.value === 0 || total.value === 0) {
    return []
  }

  const pieGenerator = d3
    .pie()
    .value((d) => d.value)
    .sort(null)

  const arcGenerator = d3
    .arc()
    .innerRadius(0)
    .outerRadius(radius.value * 0.95)

  const pieData = pieGenerator(state.stats)

  return pieData.map((d) => ({
    path: arcGenerator(d),
    fill: colorScale(d.data.name),
    data: d.data,
  }))
})

const viewBox = computed(() => `0 0 ${width.value} ${height.value}`)
</script>

<template>
  <ChartLoader v-if="state.isLoading" />
  <ChartErrorScreen v-else-if="state.isError" />
  <ChartEmptyScreen v-else-if="total === 0" />
  <div v-else class="relative">
    <div class="pie-chart-container" ref="chartContainer">
      <svg :viewBox="viewBox" preserveAspectRatio="xMidYMid meet">
        <g :transform="`translate(${width / 2}, ${height / 2})`">
          <path
            v-for="(arc, i) in arcs"
            :key="`path-${i}`"
            :d="arc.path"
            :fill="arc.fill"
          >
            <title>{{ arc.data.name }}: {{ arc.data.value }}</title>
          </path>
        </g>
      </svg>
    </div>

    <ul
      class="mt-5 pt-5 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs lg:absolute lg:top-3 lg:right-3 lg:mt-0 lg:pt-0 lg:border-t-0 lg:bg-white/95 lg:backdrop-blur-sm lg:rounded-lg lg:p-3 lg:grid-cols-1 lg:max-w-[15rem]"
    >
      <li
        v-for="arc in arcs"
        :key="`legend-${arc.data.name}`"
        class="flex items-center gap-2 min-w-0"
      >
        <span
          aria-hidden="true"
          class="h-2 w-2 rounded-full shrink-0"
          :style="{ backgroundColor: arc.fill }"
        ></span>
        <span class="text-neutral-700 truncate min-w-0">
          {{ arc.data.name }}:
        </span>
        <span class="tabular-nums text-neutral-900 font-medium shrink-0">
          {{ arc.data.value }}
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.pie-chart-container {
  width: 100%;
  height: 450px;
  max-width: 700px;
  margin: 0 auto;
}

.pie-chart-container svg {
  display: block;
  width: 100%;
  height: 100%;
}

.pie-chart-container path {
  transition: all 0.3s ease-in-out;
  stroke: white;
  stroke-width: 2px;
}
.pie-chart-container path:hover {
  opacity: 0.8;
}
</style>
