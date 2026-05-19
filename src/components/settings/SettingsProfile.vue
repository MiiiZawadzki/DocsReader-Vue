<script setup>
import { computed } from 'vue'
import UserAvatar from '@/components/UserAvatar.vue'
import { CalendarIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  user: Object,
})

const initial = computed(
  () => (props.user?.name || '').trim().slice(0, 1) || '·'
)
</script>

<template>
  <aside
    class="rounded-2xl bg-white ring-1 ring-neutral-200 shadow-sm p-6 md:p-8 lg:sticky lg:top-24 text-center"
  >
    <div class="flex justify-center">
      <UserAvatar
        v-if="user?.id"
        :user-id="user.id"
        :size="128"
        :alt="user.name"
      />
      <div
        v-else
        class="h-32 w-32 rounded-full bg-neutral-100 ring-1 ring-neutral-200 flex items-center justify-center text-3xl text-neutral-400"
      >
        {{ initial }}
      </div>
    </div>

    <h2
      class="mt-5 text-xl md:text-2xl font-light tracking-tight text-neutral-900 break-all"
    >
      {{ user?.name }}
    </h2>
    <p class="mt-1 text-sm text-neutral-500 break-all">
      {{ user?.email }}
    </p>

    <div
      v-if="user?.date"
      class="mt-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-50 ring-1 ring-neutral-200 text-xs text-neutral-600"
    >
      <CalendarIcon class="h-3.5 w-3.5 text-neutral-400" />
      <span class="text-neutral-500">
        {{ $t('views.settings.profile.member_since') }}
      </span>
      <span class="text-neutral-800 tabular-nums">{{ user.date }}</span>
    </div>
  </aside>
</template>
