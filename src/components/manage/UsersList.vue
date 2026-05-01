<script setup>
import { MinusIcon, PlusIcon } from '@heroicons/vue/24/outline'
import axios from 'axios'
import UserAvatar from '@/components/UserAvatar.vue'

const props = defineProps({
  users: Object,
  documentId: String,
})

const emit = defineEmits(['update-assignment'])

const toggleAssignment = async (user) => {
  try {
    const updatedUser = { ...user, assign: !user.assign }
    const response = await axios.put(
      `/api/manage/documents/${props.documentId}/users/${user.id}`,
      { assign: updatedUser.assign }
    )
    // TODO:- add toast notifications
    emit('update-assignment')
  } catch (error) {
    console.error('Error updating user assignment', error)
  }
}

const checkUser = (user) => {
  user.check = !user.check
}
</script>

<template>
  <div class="w-100 bg-white shadow-lg rounded-lg p-4" v-if="users.length">
    <ul>
      <li
        v-for="user in users"
        :key="user.id"
        class="flex justify-between items-center p-2 border-b border-gray-200 hover:bg-gray-100"
        @click="checkUser(user)"
      >
        <div class="flex items-center gap-2">
          <input type="checkbox" v-model="user.check" @click.stop />
          <UserAvatar :userId="user.id" :size="28" :alt="user.name" />
          <span class="text-gray-700">{{ user.name }}</span>
        </div>
        <button
          @click.stop="toggleAssignment(user)"
          class="p-2 text-sm rounded transition-colors duration-200"
          :class="
            user.assign
              ? 'bg-red-400 text-white hover:bg-red-600'
              : 'bg-green-400 text-white hover:bg-green-600'
          "
        >
          <MinusIcon class="h-5" v-if="user.assign" />
          <PlusIcon class="h-5" v-else />
        </button>
      </li>
    </ul>
  </div>
</template>
