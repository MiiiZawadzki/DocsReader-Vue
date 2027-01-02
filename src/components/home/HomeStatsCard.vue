<script setup>
import { computed, onUnmounted, watch } from 'vue'
import { animate, useMotionValue, useTransform, RowValue } from 'motion-v'
import {
  DocumentChartBarIcon,
  ExclamationCircleIcon,
} from '@heroicons/vue/24/outline'

const props = defineProps({
  total: { type: Number, default: 0 },
  read: { type: Number, default: 0 },
  isLoading: { type: Boolean, default: false },
  isError: { type: Boolean, default: false },
})

const count = useMotionValue(0)
const rounded = useTransform(() => Math.round(count.get()))

let controls = null

watch(
  () => [props.isLoading, props.isError, props.read],
  ([loading, error, read]) => {
    if (!loading && !error) {
      controls?.stop()
      controls = animate(count, read, { duration: 1.2 })
    }
  },
  { immediate: true }
)

onUnmounted(() => controls?.stop())

const percent = computed(() =>
  props.total > 0 ? Math.round((props.read / props.total) * 100) : 0
)
</script>

<template>
  <RouterLink
    to="/documents/statistics"
    class="group block bg-white rounded-2xl ring-1 ring-neutral-200 shadow-xs p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-app-red/40 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red"
  >
    <div class="flex items-center gap-2 text-neutral-700">
      <DocumentChartBarIcon class="h-5 w-5" />
      <h2 class="text-sm font-medium uppercase tracking-wide">
        {{ $t('views.home.cards.statistics.title') }}
      </h2>
    </div>

    <div v-if="isError" class="mt-6 flex items-center gap-2 text-red-700">
      <ExclamationCircleIcon class="h-5 w-5 shrink-0" />
      <span class="text-sm">{{ $t('screens.error.subtitle') }}</span>
    </div>

    <template v-else>
      <div class="mt-4 flex items-baseline gap-3">
        <span
          class="text-6xl font-extralight tabular-nums leading-none text-neutral-900"
        >
          <span
            v-if="isLoading"
            class="inline-block h-12 w-20 rounded-sm bg-neutral-200 animate-pulse align-middle"
          ></span>
          <RowValue v-else :value="rounded" />
        </span>
        <span class="text-neutral-500">
          {{
            isLoading
              ? ''
              : $t('views.home.cards.statistics.of_total', { total })
          }}
        </span>
      </div>

      <div class="mt-6">
        <div class="h-2 w-full rounded-full bg-neutral-100 overflow-hidden">
          <div
            class="h-full bg-app-red transition-all duration-700 ease-out"
            :style="{ width: isLoading ? '0%' : percent + '%' }"
          ></div>
        </div>
        <div class="mt-2 flex justify-between text-xs text-neutral-500">
          <span>{{ $t('views.home.cards.statistics.read_label') }}</span>
          <span v-if="!isLoading">{{ percent }}%</span>
        </div>
      </div>
    </template>
  </RouterLink>
</template>
