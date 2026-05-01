<script setup>
import { ref } from 'vue'
import UserAvatar from '@/components/UserAvatar.vue'

const props = defineProps({
  user: Object,
})

const readOnlyUser = ref({ ...props.user })
</script>

<template>
  <div class="bg-white p-8 rounded-lg shadow-md w-full md:max-w-md">
    <div class="flex flex-col items-center">
      <UserAvatar
        v-if="readOnlyUser?.id"
        :userId="readOnlyUser.id"
        :size="160"
        :alt="readOnlyUser.name"
        class="mb-4"
      />
      <div v-else class="w-40 h-40 bg-neutral-300 rounded-full mb-4"></div>
      <h2 class="text-2xl font-bold mb-2">{{ readOnlyUser.name }}</h2>
      <p class="text-neutral-600 mb-2">{{ readOnlyUser.email }}</p>
      <small class="text-neutral-400">
        {{ $t('views.settings.profile.created') }}
        {{ readOnlyUser.date }}</small
      >
    </div>
  </div>
</template>
