<script setup>
import { ArrowLeftIcon } from '@heroicons/vue/24/outline'
import UnderlineLink from '@/components/UnderlineLink.vue'

defineProps({
  to: String,
})
</script>

<template>
  <UnderlineLink :to="to">
    <ArrowLeftIcon
      class="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
    />
    <span>{{ $t('general.back') }}</span>
  </UnderlineLink>
</template>
