<script setup>
import UserAvatar from '@/components/UserAvatar.vue'
import PulsingDot from '@/components/PulsingDot.vue'
import {
  CheckIcon,
  CalendarDaysIcon,
  ArrowRightIcon,
  LockClosedIcon,
} from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'

const props = defineProps({
  document: Object,
  featured: { type: Boolean, default: false },
  clickable: { type: Boolean, default: true },
})

const router = useRouter()

function goToDocument() {
  if (!props.clickable) return
  router.push(`/documents/${props.document.id}`)
}
</script>

<template>
  <component
    :is="clickable ? 'button' : 'div'"
    :type="clickable ? 'button' : undefined"
    @click="goToDocument"
    :class="[
      'group relative text-left w-full bg-white rounded-2xl ring-1 ring-neutral-200 shadow-xs overflow-hidden',
      clickable
        ? 'transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-app-red/40 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red'
        : '',
      featured ? 'p-8' : 'p-5',
    ]"
  >
    <!-- Left accent pill (read state) -->
    <span
      v-if="document.status?.read"
      aria-hidden="true"
      :class="[
        'absolute left-2 w-1 bg-emerald-500 rounded-full',
        featured ? 'top-6 bottom-6' : 'top-4 bottom-4',
      ]"
    ></span>

    <!-- Featured halo -->
    <div
      v-if="featured"
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-app-red/15 blur-3xl"
    ></div>

    <div class="relative">
      <div
        v-if="featured || !document.status?.read"
        class="flex items-center justify-between gap-2 mb-3"
      >
        <div class="flex flex-wrap items-center gap-2">
          <span
            v-if="featured"
            class="inline-flex items-center px-2 py-0.5 rounded-full bg-app-red/10 text-app-red text-[11px] font-medium uppercase tracking-[0.15em]"
          >
            <slot name="featured-label">Up next</slot>
          </span>
          <span
            v-if="!document.status?.read"
            class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-app-red/10 text-app-red text-xs font-medium"
          >
            <PulsingDot color="app-red" :size="1.5" />
            {{ document.status?.name ?? $t('views.documents.segments.unread') }}
          </span>
          <span
            v-if="document.requiresConfirmation"
            class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-app-red/10 text-app-red text-xs font-medium"
          >
            <LockClosedIcon class="h-3 w-3" />
            {{ $t('badges.confirmation_required') }}
          </span>
        </div>
        <span
          v-if="featured"
          class="hidden md:inline-flex items-center gap-1 text-sm text-neutral-700 group-hover:text-app-red transition-colors shrink-0"
        >
          <slot name="open-label">Open</slot>
          <ArrowRightIcon
            class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>

      <!-- Title -->
      <h3
        :class="[
          'font-medium text-neutral-900 leading-snug',
          clickable ? 'group-hover:text-app-red transition-colors' : '',
          featured ? 'text-2xl md:text-3xl md:leading-9' : 'text-lg',
        ]"
      >
        <CheckIcon
          v-if="document.status?.read"
          class="inline-block h-4 w-4 text-emerald-500 mr-1 -mt-0.5 align-middle"
        />
        <span class="align-middle">{{ document.name }}</span>
      </h3>

      <!-- Metadata chips -->
      <div class="mt-4 flex flex-wrap items-center gap-2">
        <span
          class="inline-flex items-center gap-1.5 bg-neutral-100/80 ring-1 ring-neutral-200/60 px-2.5 py-1 rounded-full text-xs text-neutral-700"
        >
          <UserAvatar
            :userId="document.authorId"
            :size="14"
            :alt="document.userTag"
          />
          <span>{{ document.userTag }}</span>
        </span>
        <span
          class="inline-flex items-center gap-1.5 bg-neutral-100/80 ring-1 ring-neutral-200/60 px-2.5 py-1 rounded-full text-xs text-neutral-700"
        >
          <CalendarDaysIcon class="h-3 w-3" />
          <span class="tabular-nums">{{ document.dateTag }}</span>
        </span>
        <span
          v-if="document.status?.read && document.status?.date"
          class="inline-flex items-center gap-1.5 bg-emerald-50 ring-1 ring-emerald-200/60 px-2.5 py-1 rounded-full text-xs text-emerald-700"
        >
          <CheckIcon class="h-3 w-3" />
          <span class="tabular-nums">{{ document.status.date }}</span>
        </span>
      </div>

      <!-- Description -->
      <p
        :class="[
          'mt-4 pt-4 border-t border-neutral-100 text-neutral-600 leading-relaxed',
          featured ? 'text-base line-clamp-3' : 'text-sm line-clamp-2',
        ]"
      >
        {{ document.description }}
      </p>
    </div>
  </component>
</template>
