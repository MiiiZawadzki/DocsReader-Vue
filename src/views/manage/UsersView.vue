<script setup>
import { reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import LoadingScreen from '@/components/LoadingScreen.vue'
import ErrorScreen from '@/components/ErrorScreen.vue'
import SearchButton from '@/components/SearchButton.vue'
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/vue/24/outline'
import UsersList from '@/components/manage/UsersList.vue'
import EmptyDataScreen from '@/components/EmptyDataScreen.vue'
import Bar from '@/components/manage/Bar.vue'

const route = useRoute()
const documentId = route.params.uuid

const state = reactive({
  users: {},
  isLoading: true,
  isError: false,
})

const fetchUsers = async () => {
  try {
    const response = await axios.get(
      `/api/manage/documents/${documentId}/users`
    )
    state.users = response.data.users.map((user) => ({
      ...user,
      checked: false,
    }))
  } catch (error) {
    state.isError = true
    console.error('Error fetching users', error)
  } finally {
    state.isLoading = false
  }
}

onMounted(fetchUsers)

const updateUserAssignment = async () => {
  await fetchUsers()
}
</script>

<template>
  <div class="p-10">
    <Bar
      :title="$t('views.manage_documents.users.title')"
      :uuid="documentId"
      active="manage_documents_users"
    />

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
      <div class="flex col-span-1 md:col-span-2 xl:col-span-1">
        <div class="flex">
          <input
            type="text"
            name="user"
            placeholder="User"
            class="border rounded-lg w-auto p-2"
          />
          <div class="flex flex-col ms-2 gap-1">
            <button
              class="border rounded p-1 bg-neutral-200 hover:bg-neutral-300"
            >
              <ArrowUpIcon class="h-3" />
            </button>
            <button
              class="border rounded p-1 bg-neutral-200 hover:bg-neutral-300"
            >
              <ArrowDownIcon class="h-3" />
            </button>
          </div>
        </div>
      </div>
      <SearchButton />
    </div>

    <div class="mt-10">
      <LoadingScreen v-if="state.isLoading" />
      <UsersList
        :users="state.users"
        :documentId="documentId"
        @update-assignment="updateUserAssignment"
      />
      <EmptyDataScreen :visible="state.users.length === 0" />
      <ErrorScreen v-if="state.isError" />
    </div>
  </div>
</template>
