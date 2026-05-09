<script setup>
import lines from '@/assets/lines.svg'
import LocaleChanger from '@/components/LocaleChanger.vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  ArrowRightStartOnRectangleIcon,
  ArrowRightIcon,
  ArrowDownIcon,
  DocumentChartBarIcon,
  PaperAirplaneIcon,
  BoltIcon,
  ChartBarIcon,
  CheckIcon,
} from '@heroicons/vue/24/outline'

const year = new Date().getFullYear()

// Interactive demo: lets the visitor "mark a document as read" and watch
// the count + progress bar tick up. Capped at total so the bar never overflows.
const total = 30
const readCount = ref(0)
const percent = computed(() => Math.round((readCount.value / total) * 100))

let initialInterval = null

onMounted(() => {
  // Tick from 0 up to a baseline of 12 right after the card finishes fading in.
  setTimeout(() => {
    initialInterval = setInterval(() => {
      if (readCount.value < 12) {
        readCount.value++
      } else {
        clearInterval(initialInterval)
        initialInterval = null
      }
    }, 90)
  }, 700)
})

onUnmounted(() => {
  if (initialInterval) clearInterval(initialInterval)
})

const markRead = () => {
  if (readCount.value < total) readCount.value++
}
</script>

<template>
  <div class="welcome-bg min-h-screen flex flex-col">
    <!-- Top bar -->
    <div class="flex items-center justify-end gap-2 px-6 py-3">
      <LocaleChanger />
      <RouterLink
        to="/login"
        class="group relative inline-flex items-center gap-1.5 bg-transparent text-sm text-neutral-700 hover:text-app-red focus-within:text-app-red px-3 py-2 transition-colors focus:outline-none"
      >
        <ArrowRightStartOnRectangleIcon
          class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
        <span>{{ $t('views.welcome.sign_in') }}</span>
        <span
          aria-hidden="true"
          class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-neutral-300"
        ></span>
        <span
          aria-hidden="true"
          class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-app-red origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-300 ease-out"
        ></span>
      </RouterLink>
    </div>

    <div
      class="relative min-h-[calc(100vh-4.5rem)] flex items-center px-8 md:px-16 xl:px-24 py-10"
    >
      <div class="grid grid-cols-1 xl:grid-cols-2 items-center gap-12 w-full">
        <div>
          <p
            class="text-xs font-medium tracking-[0.2em] text-app-red uppercase mb-4 welcome-fade-in"
            style="--delay: 0ms"
          >
            {{ $t('views.welcome.tagline') }}
          </p>
          <h1
            class="text-6xl md:text-7xl xl:text-8xl font-extralight tracking-tight text-neutral-900 leading-[0.95] welcome-fade-in"
            style="--delay: 80ms"
          >
            {{ $t('app_name') }}
          </h1>
          <p
            class="mt-8 max-w-xl text-lg leading-relaxed text-neutral-600 welcome-fade-in"
            style="--delay: 200ms"
          >
            {{ $t('views.welcome.app_description') }}
          </p>
          <img
            :src="lines"
            alt=""
            aria-hidden="true"
            class="mt-8 h-8 welcome-fade-in"
            style="--delay: 280ms"
          />
          <div
            class="mt-8 flex flex-wrap items-center gap-5 welcome-fade-in"
            style="--delay: 360ms"
          >
            <RouterLink
              to="/login"
              class="group inline-flex items-center gap-2 rounded-full bg-app-red px-7 py-3 text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2"
            >
              {{ $t('views.welcome.sign_in') }}
              <ArrowRightIcon
                class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </RouterLink>
            <a
              href="#features"
              class="group inline-flex items-center gap-1 text-neutral-700 hover:text-app-red transition"
            >
              {{ $t('views.welcome.details_button') }}
              <span
                aria-hidden="true"
                class="transition-transform duration-200 group-hover:translate-x-1"
                >→</span
              >
            </a>
          </div>
        </div>

        <div class="hidden xl:flex justify-center items-center">
          <div class="relative welcome-fade-in" style="--delay: 440ms">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute -inset-12 bg-app-red/15 blur-3xl rounded-full"
            ></div>
            <div
              class="relative bg-white rounded-2xl ring-1 ring-neutral-200 shadow-lg p-8 w-[22rem] -rotate-2 transition-transform duration-500 hover:rotate-0 welcome-float"
            >
              <div class="flex items-center gap-2 text-neutral-700">
                <DocumentChartBarIcon class="h-5 w-5" />
                <h3 class="text-sm font-medium uppercase tracking-wide">
                  {{ $t('views.home.cards.statistics.title') }}
                </h3>
              </div>
              <button
                type="button"
                @click="markRead"
                :disabled="readCount >= total"
                :aria-label="$t('views.welcome.demo.mark_read_aria')"
                :title="$t('views.welcome.demo.mark_read_aria')"
                class="absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-600 hover:bg-app-red/10 hover:text-app-red disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <CheckIcon class="h-3 w-3" />
                <span>{{ $t('views.welcome.demo.mark_read') }}</span>
              </button>
              <div class="mt-4 flex items-baseline gap-3">
                <span
                  class="text-7xl font-extralight tabular-nums leading-none text-neutral-900"
                  >{{ readCount }}</span
                >
                <span class="text-neutral-500">
                  {{ $t('views.home.cards.statistics.of_total', { total }) }}
                </span>
              </div>
              <div class="mt-6">
                <div
                  class="h-2 w-full rounded-full bg-neutral-100 overflow-hidden"
                >
                  <div
                    class="h-full bg-app-red transition-all duration-500 ease-out"
                    :style="{ width: percent + '%' }"
                  ></div>
                </div>
                <div class="mt-2 flex justify-between text-xs text-neutral-500">
                  <span>{{
                    $t('views.home.cards.statistics.read_label')
                  }}</span>
                  <span class="tabular-nums">{{ percent }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll cue -->
      <a
        href="#features"
        aria-label="Scroll to features"
        class="hidden md:flex absolute bottom-14 left-1/2 -translate-x-1/2 text-neutral-500 hover:text-app-red transition welcome-bounce"
      >
        <ArrowDownIcon class="h-5 w-5" />
      </a>
    </div>

    <!-- Features -->
    <section class="px-8 md:px-16 xl:px-24 pt-24 pb-12">
      <h2
        id="features"
        class="text-3xl md:text-4xl font-extralight tracking-tight text-neutral-900 mb-12 max-w-2xl scroll-mt-12"
      >
        {{ $t('views.welcome.features_heading') }}
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Assign card -->
        <div
          class="bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-8 transition duration-200 hover:-translate-y-0.5 hover:shadow-md welcome-fade-in"
          style="--delay: 480ms"
        >
          <div
            class="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-app-red/10 text-app-red mb-4"
          >
            <PaperAirplaneIcon class="h-5 w-5" />
          </div>
          <h3 class="text-lg font-medium text-neutral-900">
            {{ $t('views.welcome.features.assign.title') }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-neutral-600">
            {{ $t('views.welcome.features.assign.description') }}
          </p>
          <div
            class="mt-6 pt-6 border-t border-neutral-100 flex items-center justify-between"
          >
            <div class="flex -space-x-2">
              <div
                class="h-7 w-7 rounded-full bg-app-red/15 ring-2 ring-white text-app-red text-xs font-medium flex items-center justify-center"
              >
                A
              </div>
              <div
                class="h-7 w-7 rounded-full bg-app-red/15 ring-2 ring-white text-app-red text-xs font-medium flex items-center justify-center"
              >
                M
              </div>
              <div
                class="h-7 w-7 rounded-full bg-app-red/15 ring-2 ring-white text-app-red text-xs font-medium flex items-center justify-center"
              >
                J
              </div>
              <div
                class="h-7 w-7 rounded-full bg-neutral-100 ring-2 ring-white text-neutral-500 text-[10px] font-medium flex items-center justify-center"
              >
                +5
              </div>
            </div>
            <span class="text-xs text-neutral-500">
              {{ $t('views.welcome.demo.recipients') }}
            </span>
          </div>
        </div>

        <!-- Track card -->
        <div
          class="bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-8 transition duration-200 hover:-translate-y-0.5 hover:shadow-md welcome-fade-in"
          style="--delay: 560ms"
        >
          <div
            class="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-app-red/10 text-app-red mb-4"
          >
            <BoltIcon class="h-5 w-5" />
          </div>
          <h3 class="text-lg font-medium text-neutral-900">
            {{ $t('views.welcome.features.track.title') }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-neutral-600">
            {{ $t('views.welcome.features.track.description') }}
          </p>
          <div class="mt-6 pt-6 border-t border-neutral-100 space-y-2.5">
            <div class="flex items-center gap-2 text-xs">
              <span class="relative inline-flex h-1.5 w-1.5 shrink-0">
                <span
                  class="absolute inset-0 rounded-full bg-app-red opacity-75 animate-ping"
                ></span>
                <span
                  class="relative h-1.5 w-1.5 rounded-full bg-app-red"
                ></span>
              </span>
              <span class="text-neutral-800 font-medium truncate">
                "Q3 Report"
              </span>
              <span
                class="ml-auto inline-flex items-center px-1.5 py-0.5 rounded-full bg-app-red/10 text-app-red text-[10px] font-medium tracking-wide uppercase"
              >
                {{ $t('views.welcome.demo.live') }}
              </span>
            </div>
            <div class="flex items-center gap-2 text-xs">
              <span
                class="h-1.5 w-1.5 rounded-full bg-neutral-300 shrink-0"
              ></span>
              <span class="text-neutral-600 truncate">
                "Onboarding policy"
              </span>
              <span class="ml-auto text-neutral-400 shrink-0">
                {{ $t('views.welcome.demo.minutes_ago', { n: 12 }) }}
              </span>
            </div>
          </div>
        </div>

        <!-- Measure card -->
        <div
          class="bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-8 transition duration-200 hover:-translate-y-0.5 hover:shadow-md welcome-fade-in"
          style="--delay: 640ms"
        >
          <div
            class="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-app-red/10 text-app-red mb-4"
          >
            <ChartBarIcon class="h-5 w-5" />
          </div>
          <h3 class="text-lg font-medium text-neutral-900">
            {{ $t('views.welcome.features.measure.title') }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-neutral-600">
            {{ $t('views.welcome.features.measure.description') }}
          </p>
          <div class="mt-6 pt-6 border-t border-neutral-100 space-y-3 text-xs">
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-neutral-700 truncate">"Q3 Report"</span>
                <span class="tabular-nums text-neutral-500">80%</span>
              </div>
              <div class="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <div class="h-full bg-app-red" style="width: 80%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-neutral-700 truncate"
                  >"Onboarding policy"</span
                >
                <span class="tabular-nums text-neutral-500">60%</span>
              </div>
              <div class="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <div class="h-full bg-app-red" style="width: 60%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-neutral-700 truncate">"Compliance v2"</span>
                <span class="tabular-nums text-neutral-500">35%</span>
              </div>
              <div class="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <div class="h-full bg-app-red" style="width: 35%"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="px-8 md:px-16 xl:px-24 py-12">
      <div
        class="relative max-w-3xl mx-auto bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-10 md:p-14 text-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-56 w-[28rem] bg-app-red/15 blur-3xl rounded-full"
        ></div>
        <h2
          class="relative text-3xl md:text-4xl font-extralight tracking-tight text-neutral-900"
        >
          {{ $t('views.welcome.cta.title') }}
        </h2>
        <p class="relative mt-4 max-w-xl mx-auto text-neutral-600">
          {{ $t('views.welcome.cta.subtitle') }}
        </p>
        <div class="relative mt-8 flex justify-center">
          <RouterLink
            to="/login"
            class="group inline-flex items-center gap-2 rounded-full bg-app-red px-7 py-3 text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red focus-visible:ring-offset-2"
          >
            {{ $t('views.welcome.sign_in') }}
            <ArrowRightIcon
              class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer
      class="mt-auto px-8 md:px-16 xl:px-24 pt-12 pb-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-neutral-500"
    >
      <p>
        © {{ year }} {{ $t('app_name') }}.
        {{ $t('views.welcome.footer.rights') }}
      </p>
      <nav class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href="#" class="hover:text-app-red transition">
          {{ $t('views.welcome.footer.privacy') }}
        </a>
        <a href="#" class="hover:text-app-red transition">
          {{ $t('views.welcome.footer.terms') }}
        </a>
        <a href="#" class="hover:text-app-red transition">
          {{ $t('views.welcome.footer.contact') }}
        </a>
      </nav>
    </footer>
  </div>
</template>

<style scoped>
.welcome-bg {
  --crosshair: url("data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'><path d='M9 0v18M0 9h18' stroke='%230f172a' stroke-opacity='0.15' stroke-width='1'/></svg>");

  background-color: #f3f4f6;
  background-image:
    var(--crosshair), var(--crosshair), var(--crosshair),
    radial-gradient(circle, rgba(15, 23, 42, 0.1) 1px, transparent 1px),
    radial-gradient(
      ellipse 90% 55% at 50% 0%,
      rgba(199, 39, 114, 0.14),
      transparent 70%
    );
  background-repeat: no-repeat, no-repeat, no-repeat, repeat, no-repeat;
  background-position:
    24px 24px,
    24px calc(100% - 24px),
    calc(100% - 24px) calc(100% - 24px),
    0 0,
    top center;
  background-size:
    18px 18px,
    18px 18px,
    18px 18px,
    24px 24px,
    100% 100%;
}

.welcome-fade-in {
  animation: welcome-fade 0.6s ease-out both;
  animation-delay: var(--delay, 0ms);
}

@keyframes welcome-fade {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.welcome-float {
  animation: welcome-float 6s ease-in-out infinite;
}

@keyframes welcome-float {
  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }
  50% {
    transform: translateY(-6px) rotate(-2deg);
  }
}

.welcome-float:hover {
  animation: none;
}

.welcome-bounce {
  animation: welcome-bounce 1.8s ease-in-out 1.2s infinite;
}

@keyframes welcome-bounce {
  0%,
  100% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, 4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .welcome-fade-in,
  .welcome-float,
  .welcome-bounce {
    animation: none;
  }
}
</style>
