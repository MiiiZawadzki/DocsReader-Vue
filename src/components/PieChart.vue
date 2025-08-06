<script setup>
import { computed } from 'vue'
import * as d3 from 'd3'
import axios from 'axios'
import { onMounted, reactive } from 'vue'
import ChartLoader from './ChartLoader.vue'
import ChartErrorScreen from './ChartErrorScreen.vue'

const props = defineProps({
  url: {
    type: String,
  },
  width: {
    type: Number,
    default: 700,
  },
  height: {
    type: Number,
    default: 450,
  },
})

const state = reactive({
  stats: [],
  isLoading: true,
  isError: false,
})

onMounted(async () => {
  try {
    const response = await axios.get(props.url)
    state.stats = response.data.chart_data
  } catch (error) {
    state.isError = true
    console.error('Error fetching statistics data', error)
  } finally {
    state.isLoading = false
  }
})

const radius = Math.min(props.width, props.height) / 2
const colorScale = d3
  .scaleOrdinal()
  .range(['#DC6ACF', '#745C97', '#39375B', '#F5B0CB', '#C4BBB8', '#88D18A'])

const arcs = computed(() => {
  const pieGenerator = d3
    .pie()
    .value((d) => d.value)
    .sort(null)
  const arcGenerator = d3
    .arc()
    .innerRadius(0)
    .outerRadius(radius * 0.8)

  const labelArcGenerator = d3
    .arc()
    .innerRadius(radius * 0.9)
    .outerRadius(radius * 0.9)

  console.log('state.stats', state.stats)
  const pieData = pieGenerator(state.stats)

  return pieData.map((d) => {
    const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2

    return {
      path: arcGenerator(d),
      fill: colorScale(d.data.name),
      data: d.data,
      labelPos: labelArcGenerator.centroid(d),
      textAnchor: midAngle < Math.PI ? 'start' : 'end',
    }
  })
})
</script>

<template>
  <ChartLoader v-if="state.isLoading" />
  <ChartErrorScreen v-if="state.isError" />
  <div class="pie-chart" v-else>
    <svg :width="width" :height="height">
      <g :transform="`translate(${width / 2}, ${height / 2})`">
        <path
          v-for="(arc, i) in arcs"
          :key="`path-${i}`"
          :d="arc.path"
          :fill="arc.fill"
        >
          <title>{{ arc.data.name }}: {{ arc.data.value }}</title>
        </path>

        <g class="labels">
          <text
            v-for="(arc, i) in arcs"
            :key="`label-${i}`"
            :transform="`translate(${arc.labelPos})`"
            :text-anchor="arc.textAnchor"
            dy="0.35em"
          >
            {{ arc.data.name }}: {{ arc.data.value }}
          </text>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.pie-chart svg {
  display: block;
  margin: 0 auto;
}
.pie-chart path {
  transition: all 0.3s ease-in-out;
  stroke: white;
  stroke-width: 2px;
}
.pie-chart path:hover {
  opacity: 0.8;
}
</style>
