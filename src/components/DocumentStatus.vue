<script setup>
import { DocumentCheckIcon, DocumentMinusIcon } from '@heroicons/vue/24/outline'

defineProps({
  read: Boolean,
  status: String,
  readDate: String,
})
</script>

<template>
  <div class="flex flex-row items-center py-2 md:py-0">
    <DocumentCheckIcon v-if="read" class="h-6 text-emerald-600 me-1" />
    <DocumentMinusIcon v-else class="h-6 text-neutral-500 me-1" />
    <div class="flex flex-col">
      <small
        :class="[
          read ? 'text-emerald-600' : 'text-neutral-500',
          'p-0 m-0 font-light',
        ]"
        style="font-size: small"
      >
        {{ status }}
      </small>
      <small
        v-if="read"
        class="p-0 m-0 font-light text-emerald-600"
        style="font-size: x-small"
      >
        {{ readDate }}
      </small>
    </div>
  </div>
</template>
