<script setup>
import MenuItems from '@/components/MenuItems.vue'
import logo from '@/assets/DocsReader_logo.png'

defineProps({
  showHeader: Boolean,
})
</script>

<template>
  <div v-if="showHeader" class="hidden md:flex flex-col w-16 bg-neutral-800">
    <div class="flex items-center justify-center h-16 bg-neutral-800">
      <span class="text-white font-bold uppercase">
        <img :src="logo" alt="" class="h-8 rounded-sm" />
      </span>
    </div>
    <hr class="mx-3 border-[#e882b2]" />
    <div class="flex flex-col flex-1 overflow-y-auto">
      <nav class="flex-1 px-2 py-4 bg-neutral-800">
        <MenuItems />
      </nav>
    </div>
  </div>
</template>
