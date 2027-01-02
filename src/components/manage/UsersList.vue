<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { CheckIcon, PlusIcon, XMarkIcon } from '@heroicons/vue/24/outline'
import UserAvatar from '@/components/UserAvatar.vue'

const props = defineProps({
  users: Array,
  documentId: String,
})

const emit = defineEmits(['assignment-toggled'])

const pending = ref(new Set())

const toggleAssignment = async (user) => {
  if (pending.value.has(user.id)) return
  const nextAssign = !user.assign

  pending.value.add(user.id)
  emit('assignment-toggled', user.id, nextAssign)

  try {
    await axios.put(
      `/api/manage/documents/${props.documentId}/users/${user.id}`,
      { assign: nextAssign }
    )
  } catch (error) {
    emit('assignment-toggled', user.id, !nextAssign)
    console.error('Error updating user assignment', error)
  } finally {
    pending.value.delete(user.id)
  }
}
</script>

<template>
  <div
    class="bg-white ring-1 ring-neutral-200 rounded-2xl shadow-xs overflow-hidden"
  >
    <ul class="divide-y divide-neutral-100">
      <li
        v-for="user in users"
        :key="user.id"
        class="flex items-center gap-3 px-4 py-3 md:px-5 md:py-4 transition-colors hover:bg-neutral-50/60"
      >
        <UserAvatar :user-id="user.id" :size="36" :alt="user.name" />

        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-neutral-900 truncate">
            {{ user.name }}
          </p>
          <p class="mt-0.5 text-xs">
            <span
              v-if="user.assign"
              class="inline-flex items-center gap-1 text-emerald-700"
            >
              <CheckIcon class="h-3 w-3" stroke-width="2.5" />
              {{ $t('views.manage_documents.users.assigned_pill') }}
            </span>
            <span v-else class="text-neutral-400">
              {{ $t('views.manage_documents.users.unassigned_pill') }}
            </span>
          </p>
        </div>

        <button
          type="button"
          @click="toggleAssignment(user)"
          :disabled="pending.has(user.id)"
          :class="[
            'inline-flex items-center gap-1.5 rounded-full text-xs font-medium px-3 py-1.5 transition focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed',
            user.assign
              ? 'text-neutral-600 ring-1 ring-neutral-200 hover:text-red-600 hover:ring-red-200 focus-visible:ring-red-400'
              : 'bg-app-red text-white shadow-xs hover:shadow-md hover:-translate-y-0.5 focus-visible:ring-app-red',
          ]"
        >
          <span
            v-if="pending.has(user.id)"
            aria-hidden="true"
            class="h-3 w-3 rounded-full border-2 border-current border-t-transparent animate-spin"
          ></span>
          <template v-else>
            <XMarkIcon v-if="user.assign" class="h-3.5 w-3.5" />
            <PlusIcon v-else class="h-3.5 w-3.5" />
          </template>
          {{
            user.assign
              ? $t('views.manage_documents.users.unassign_button')
              : $t('views.manage_documents.users.assign_button')
          }}
        </button>
      </li>
    </ul>
  </div>
</template>
