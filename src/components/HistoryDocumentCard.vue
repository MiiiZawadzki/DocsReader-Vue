<script setup>
import UserTag from './tags/UserTag.vue'
import DateTag from './tags/DateTag.vue'
import DocumentStatus from './DocumentStatus.vue'

const props = defineProps({
  document: Object,
})
</script>

<template>
  <div
    class="rounded-xl bg-white shadow-lg rounded-lg p-5 h-fit space-y-2 hover:bg-neutral-50 hover:outline hover:outline-gray-300"
  >
    <div class="flex flex-col xl:flex-row justify-between">
      <h3 class="text-2xl">{{ document.name }}</h3>
      <DocumentStatus
        :read="document.status.read"
        :status="document.status.name"
        :readDate="document.status.date"
      />
    </div>
    <div class="flex flex-row mb-2 gap-2">
      <UserTag :user="document.userTag" :userId="document.authorId" />
      <DateTag :date="document.dateTag" />
    </div>
    <hr />
    <div>
      {{ document.description }}
    </div>
  </div>
</template>
