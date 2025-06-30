<script setup>
import {
  HomeIcon,
  DocumentIcon,
  CogIcon,
  PencilSquareIcon,
} from '@heroicons/vue/24/outline'
import { useRoute } from 'vue-router'

const isActive = (routePath) => useRoute().path.startsWith(routePath)
</script>

<template>
  <RouterLink
    to="/home"
    :class="[
      isActive('/home') ? 'bg-neutral-700' : '',
      'flex items-center p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-600',
    ]"
  >
    <HomeIcon class="h-4 md:h-6 me-2 md:me-0" /><span class="md:hidden">{{
      $t('menu.items.home')
    }}</span>
  </RouterLink>
  <RouterLink
    to="/documents"
    :class="[
      isActive('/documents') ? 'bg-neutral-700' : '',
      'mt-8 flex items-center p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-600',
    ]"
  >
    <DocumentIcon class="h-4 md:h-6 me-2 md:me-0" /><span class="md:hidden">{{
      $t('menu.items.documents')
    }}</span>
  </RouterLink>
  <RouterLink
    to="/manage/documents"
    v-can="'manage-documents'"
    :class="[
      isActive('/manage/documents') ? 'bg-neutral-700' : '',
      'mt-8 flex items-center p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-600',
    ]"
  >
    <PencilSquareIcon class="h-4 md:h-6 me-2 md:me-0" /><span
      class="md:hidden"
      >{{ $t('menu.items.manage_documents') }}</span
    >
  </RouterLink>
  <RouterLink
    to="/settings"
    :class="[
      isActive('/settings') ? 'bg-neutral-700' : '',
      'mt-8 flex items-center p-2 rounded-md md:justify-center text-neutral-300 hover:bg-neutral-600',
    ]"
  >
    <CogIcon class="h-4 md:h-6 me-2 md:me-0" /><span class="md:hidden">{{
      $t('menu.items.settings')
    }}</span>
  </RouterLink>
</template>
