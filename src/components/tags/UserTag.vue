<script setup>
import { UserPlusIcon } from '@heroicons/vue/24/outline'
import UserAvatar from '@/components/UserAvatar.vue'

defineProps({
  user: String,
  userId: {
    type: [Number, String, null],
    default: null,
  },
})
</script>

<template>
  <small class="me-2 flex flex-row justify-start items-center">
    <UserAvatar
      v-if="userId !== null && userId !== undefined"
      :userId="userId"
      :size="20"
      :alt="user"
      class="me-1"
    />
    <UserPlusIcon v-else class="h-4 me-1" />
    {{ user }}
  </small>
</template>
