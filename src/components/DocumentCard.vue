<script setup>
import UserTag from './tags/UserTag.vue'
import DateTag from './tags/DateTag.vue'
import DocumentStatus from './DocumentStatus.vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  document: Object,
})

const router = useRouter()

function goToDocument() {
  router.push(`/documents/${props.document.id}`)
}
</script>

<template>
  <div
    @click="goToDocument"
    class="rounded-xl bg-white shadow-lg rounded-lg p-5 h-fit space-y-2 cursor-pointer hover:bg-neutral-50 hover:outline hover:outline-[#e882b2]"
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
