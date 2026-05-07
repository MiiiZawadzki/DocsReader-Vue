<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import UserAvatar from '@/components/UserAvatar.vue'

defineProps({
  name: {
    type: String,
    default: '',
  },
  userId: {
    type: [Number, String, null],
    default: null,
  },
})

const { locale } = useI18n()

const greetingKey = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'views.home.greeting.morning'
  if (h < 18) return 'views.home.greeting.afternoon'
  return 'views.home.greeting.evening'
})

const today = computed(() =>
  new Intl.DateTimeFormat(locale.value, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())
)
</script>

<template>
  <div class="flex items-center gap-5">
    <UserAvatar v-if="userId" :userId="userId" :size="64" :alt="name" />
    <div>
      <h1 class="text-5xl font-extralight tracking-tight text-neutral-900">
        {{ $t(greetingKey, { name }) }}
      </h1>
      <p class="text-neutral-500 mt-2 capitalize">{{ today }}</p>
    </div>
  </div>
</template>
