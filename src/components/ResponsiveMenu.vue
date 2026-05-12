<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  DocumentIcon,
  PencilSquareIcon,
  CogIcon,
  LanguageIcon,
  ArrowLeftStartOnRectangleIcon,
} from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth.store'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'

const route = useRoute()
const auth = useAuthStore()
const { availableLocales } = useI18n()

function changeLocale(selected) {
  if (availableLocales.includes(selected)) {
    localStorage.setItem('app-locale', selected)
    window.location.reload()
  }
}

const open = ref(false)
const hamburgerRef = ref(null)
const closeBtnRef = ref(null)

useBodyScrollLock(open)

const navItems = [
  { to: '/home', icon: HomeIcon, labelKey: 'menu.items.home' },
  { to: '/documents', icon: DocumentIcon, labelKey: 'menu.items.documents' },
  {
    to: '/manage/documents',
    icon: PencilSquareIcon,
    labelKey: 'menu.items.manage_documents',
    permission: 'manage-documents',
  },
  { to: '/settings', icon: CogIcon, labelKey: 'menu.items.settings' },
]

const visibleNavItems = computed(() =>
  navItems.filter(
    (item) =>
      !item.permission || auth.user?.permissions?.includes(item.permission)
  )
)

const isActive = (to) => route.path.startsWith(to)

function openDrawer() {
  open.value = true
  nextTick(() => closeBtnRef.value?.focus())
}

function closeDrawer() {
  open.value = false
  nextTick(() => hamburgerRef.value?.focus())
}

function handleKeydown(e) {
  if (e.key === 'Escape' && open.value) closeDrawer()
}

watch(
  () => route.path,
  () => {
    if (open.value) open.value = false
  }
)

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <!-- Mobile top bar -->
  <div
    class="sticky top-0 z-30 md:hidden flex items-center justify-between h-14 px-4 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800/60"
  >
    <RouterLink
      to="/home"
      class="inline-flex items-center text-app-red"
      aria-label="DocsReader"
    >
      <svg
        viewBox="0 0 436 63"
        class="h-4 w-auto"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 58.5L57.5 5L107 58.5L162.5 5L208 58.5L253.5 5L304.5 58.5L346.5 5L386 58.5L433.5 5"
          stroke="currentColor"
          stroke-width="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </RouterLink>
    <button
      ref="hamburgerRef"
      type="button"
      @click="openDrawer"
      :aria-label="$t('views.menu.open_label')"
      aria-controls="mobile-drawer"
      :aria-expanded="open"
      class="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-300 hover:text-app-red hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red transition-colors"
    >
      <Bars3Icon class="h-6 w-6" />
    </button>
  </div>

  <Teleport to="body">
    <Transition name="backdrop">
      <div
        v-if="open"
        aria-hidden="true"
        class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        @click="closeDrawer"
      ></div>
    </Transition>

    <Transition name="drawer">
      <aside
        v-if="open"
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="$t('views.menu.aria_label')"
        class="dark-drawer fixed top-0 right-0 z-50 h-screen w-full max-w-xs shadow-2xl flex flex-col md:hidden"
      >
        <!-- Header -->
        <div
          class="flex items-center justify-between h-14 px-5 border-b border-neutral-800/60"
        >
          <svg
            viewBox="0 0 436 63"
            class="h-4 w-auto text-app-red"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 58.5L57.5 5L107 58.5L162.5 5L208 58.5L253.5 5L304.5 58.5L346.5 5L386 58.5L433.5 5"
              stroke="currentColor"
              stroke-width="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <button
            ref="closeBtnRef"
            type="button"
            @click="closeDrawer"
            :aria-label="$t('views.menu.close_label')"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-300 hover:text-app-red hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-app-red transition-colors"
          >
            <XMarkIcon class="h-5 w-5" />
          </button>
        </div>

        <!-- Nav list -->
        <nav class="flex-1 overflow-y-auto py-3">
          <RouterLink
            v-for="item in visibleNavItems"
            :key="item.to"
            :to="item.to"
            @click="closeDrawer"
            :class="[
              'relative flex items-center gap-3 px-5 py-3 text-sm transition-colors',
              isActive(item.to)
                ? 'text-app-red bg-app-red/10 font-medium'
                : 'text-neutral-300 hover:bg-white/5 hover:text-white',
            ]"
          >
            <span
              v-if="isActive(item.to)"
              aria-hidden="true"
              class="absolute left-2 top-3 bottom-3 w-1 bg-app-red rounded-full"
            ></span>
            <component :is="item.icon" class="h-5 w-5 shrink-0" />
            <span>{{ $t(item.labelKey) }}</span>
          </RouterLink>
        </nav>

        <div class="border-t border-neutral-800/60 py-2">
          <div class="flex items-center justify-between px-5 py-3">
            <div class="flex items-center gap-3 text-sm text-neutral-300">
              <LanguageIcon class="h-5 w-5 text-neutral-400 shrink-0" />
              <span>{{ $t('views.menu.language_label') }}</span>
            </div>
            <div
              role="group"
              :aria-label="$t('views.menu.language_label')"
              class="inline-flex items-center gap-0.5 bg-white/5 rounded-full p-0.5"
            >
              <button
                v-for="locale in $i18n.availableLocales"
                :key="`mobile-locale-${locale}`"
                type="button"
                @click="changeLocale(locale)"
                :class="[
                  'rounded-full px-3 py-1 text-xs font-medium transition tabular-nums',
                  $i18n.locale === locale
                    ? 'bg-app-red text-white'
                    : 'text-neutral-400 hover:text-neutral-200',
                ]"
              >
                {{ locale.toUpperCase() }}
              </button>
            </div>
          </div>

          <button
            type="button"
            @click="auth.logout()"
            class="flex items-center gap-3 w-full px-5 py-3 text-sm text-neutral-300 hover:bg-white/5 hover:text-app-red transition-colors"
          >
            <ArrowLeftStartOnRectangleIcon class="h-5 w-5 shrink-0" />
            <span>{{ $t('menu.items.logout') }}</span>
          </button>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dark-drawer {
  background-color: rgb(23 23 23);
  background-image: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.04) 1px,
    transparent 1px
  );
  background-size: 24px 24px;
}

/* Drawer slide */
.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.25s ease-out;
}
.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
}

/* Backdrop fade */
.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 0.2s ease-out;
}
.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active,
  .drawer-leave-active,
  .backdrop-enter-active,
  .backdrop-leave-active {
    transition: none;
  }
}
</style>
