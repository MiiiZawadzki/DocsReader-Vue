<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  ChartBarIcon,
  CheckBadgeIcon,
  CheckIcon,
  ClockIcon,
  PauseIcon,
  UsersIcon,
} from '@heroicons/vue/24/outline'
import readerEn from '@/assets/landing/reader-en.webp'
import readerPl from '@/assets/landing/reader-pl.webp'
import managerEn from '@/assets/landing/manager-en.webp'
import managerPl from '@/assets/landing/manager-pl.webp'

const { locale } = useI18n()

const images = {
  en: { reader: readerEn, manager: managerEn },
  pl: { reader: readerPl, manager: managerPl },
}

const rows = computed(() => {
  const localized = images[locale.value] ?? images.en
  return [
    {
      key: 'reader',
      image: localized.reader,
      points: { countdown: ClockIcon, pause: PauseIcon, confirm: CheckIcon },
    },
    {
      key: 'manager',
      image: localized.manager,
      points: { pages: ChartBarIcon, sessions: UsersIcon, dates: CheckBadgeIcon },
    },
  ]
})
</script>

<template>
  <section
    id="audience"
    class="px-8 md:px-16 xl:px-24 pt-24 space-y-24 xl:space-y-32"
  >
    <div
      v-for="row in rows"
      :key="row.key"
      class="grid grid-cols-1 items-center gap-10 xl:gap-20"
      :class="
        row.key === 'manager'
          ? 'lg:grid-cols-[3fr_2fr]'
          : 'lg:grid-cols-[2fr_3fr]'
      "
    >
      <div>
        <p
          class="text-xs font-medium tracking-[0.2em] text-app-red uppercase mb-4"
        >
          {{ $t(`views.welcome.audience.${row.key}.label`) }}
        </p>
        <h2
          class="text-3xl md:text-4xl font-extralight tracking-tight text-neutral-900"
        >
          {{ $t(`views.welcome.audience.${row.key}.title`) }}
        </h2>
        <ul class="mt-8 space-y-6">
          <li
            v-for="(icon, point) in row.points"
            :key="point"
            class="flex gap-4"
          >
            <span
              class="inline-flex shrink-0 items-center justify-center h-10 w-10 rounded-xl bg-app-red/10 text-app-red"
            >
              <component :is="icon" class="h-5 w-5" />
            </span>
            <div>
              <h3 class="font-medium text-neutral-900">
                {{
                  $t(
                    `views.welcome.audience.${row.key}.points.${point}.title`
                  )
                }}
              </h3>
              <p class="mt-1 text-sm leading-relaxed text-neutral-600">
                {{
                  $t(
                    `views.welcome.audience.${row.key}.points.${point}.description`
                  )
                }}
              </p>
            </div>
          </li>
        </ul>
      </div>

      <div class="relative" :class="{ 'lg:order-first': row.key === 'manager' }">
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -inset-6 bg-app-red/15 blur-3xl rounded-full"
        ></div>
        <div
          class="relative bg-white rounded-2xl ring-1 ring-neutral-200 shadow-lg overflow-hidden"
        >
          <!-- Phones get a square crop, so the text in the screenshot stays readable -->
          <img
            :src="row.image"
            :alt="$t(`views.welcome.audience.${row.key}.image_alt`)"
            width="1440"
            height="1000"
            loading="lazy"
            class="w-full h-auto aspect-square sm:aspect-[36/25] object-cover object-left-top"
          />
          <!-- The countdown is small in the real toolbar, so it's pointed out -->
          <span
            v-if="row.key === 'reader'"
            aria-hidden="true"
            class="absolute left-3 top-[12.5%] rounded-full bg-app-red px-3 py-1 text-xs sm:text-sm text-white shadow-md before:absolute before:-top-1 before:left-[calc(10%+1rem)] before:h-2.5 before:w-2.5 before:rotate-45 before:bg-app-red"
          >
            {{ $t('views.welcome.audience.reader.countdown_label') }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
