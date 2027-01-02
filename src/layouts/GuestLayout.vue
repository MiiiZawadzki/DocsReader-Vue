<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline'
import BackButton from '@/components/BackButton.vue'
import LocaleChanger from '@/components/LocaleChanger.vue'
import UnderlineLink from '@/components/UnderlineLink.vue'

const route = useRoute()
const isLanding = computed(() => route.path === '/')
</script>

<template>
  <div :class="['bg-dots flex min-h-svh flex-col', { landing: isLanding }]">
    <header class="flex items-center gap-2 px-6 py-3">
      <BackButton v-if="!isLanding" to="/" />
      <LocaleChanger class="ml-auto" />
      <UnderlineLink v-if="isLanding" to="/login">
        <ArrowRightStartOnRectangleIcon
          class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
        <span>{{ $t('views.welcome.sign_in') }}</span>
      </UnderlineLink>
    </header>

    <main class="flex flex-1 flex-col">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.landing {
  --glow: radial-gradient(
    ellipse 90% 55% at 50% 0%,
    rgb(199 39 114 / 0.14),
    transparent 70%
  );
}
</style>
