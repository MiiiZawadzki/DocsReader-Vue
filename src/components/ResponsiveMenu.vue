<script setup>
import MenuItems from '@/components/MenuItems.vue'
import { Bars3Icon } from '@heroicons/vue/24/solid'
import { ref } from 'vue'
import LocaleChanger from '@/components/LocaleChanger.vue'
import LogoutButton from '@/components/LogoutButton.vue'

const isOpen = ref(false)

const toggle = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div
    class="sticky top-0 md:hidden items-center justify-between h-16 bg-neutral-800 border-b border-gray-200"
  >
    <div class="flex min-w-full justify-between items-center px-4">
      <button class="text-gray-500 p-2" @click="toggle">
        <Bars3Icon class="w-10 h-10" />
      </button>
    </div>
  </div>

  <div
    :class="[
      isOpen ? 'block p-5 rounded mt-14' : 'hidden',
      'fixed w-80 lg:w-auto bg-neutral-800 md:hidden opacity-98 z-50',
    ]"
  >
    <MenuItems />
    <hr class="my-4" />
    <div class="dark-actions flex flex-col items-start gap-2">
      <LocaleChanger />
      <LogoutButton />
    </div>
  </div>
</template>

<style scoped>
.opacity-98 {
  opacity: 98%;
}

.dark-actions :deep(.text-neutral-700) {
  color: rgb(229 229 229); /* neutral-200 */
}

.dark-actions :deep(.text-neutral-500) {
  color: rgb(163 163 163); /* neutral-400 */
}

.dark-actions :deep(.bg-neutral-300) {
  background-color: rgb(82 82 82); /* neutral-600 */
}
</style>
