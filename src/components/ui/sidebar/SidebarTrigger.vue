<script setup>
import { Bars3Icon } from '@heroicons/vue/24/outline'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { useSidebar } from './utils'

const props = defineProps({
  class: {
    type: [Boolean, null, String, Object, Array],
    required: false,
    skipCheck: true,
  },
})

const { toggleSidebar } = useSidebar()
</script>

<template>
  <Button
    data-sidebar="trigger"
    data-slot="sidebar-trigger"
    variant="ghost"
    size="icon"
    :class="cn('size-9', props.class)"
    @click="toggleSidebar"
  >
    <Bars3Icon class="size-5" />
    <span class="sr-only">{{ $t('views.menu.toggle_label') }}</span>
  </Button>
</template>
