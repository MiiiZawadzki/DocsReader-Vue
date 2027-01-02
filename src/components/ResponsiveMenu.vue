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
  ArrowLeftStartOnRectangleIcon,
} from '@heroicons/vue/24/outline'
import { useAuthStore } from '@/stores/auth.store'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import UserAvatar from '@/components/UserAvatar.vue'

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
const drawerRef = ref(null)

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

const isActive = (to) => route.path === to || route.path.startsWith(`${to}/`)

const userInitial = computed(
  () => (auth.user?.name || '').trim().slice(0, 1) || '·'
)

function openDrawer() {
  open.value = true
  nextTick(() => closeBtnRef.value?.focus())
}

function closeDrawer() {
  open.value = false
  nextTick(() => hamburgerRef.value?.focus())
}

function handleKeydown(e) {
  if (!open.value) return
  if (e.key === 'Escape') {
    closeDrawer()
    return
  }
  if (e.key === 'Tab' && drawerRef.value) {
    // Simple focus trap within the drawer.
    const focusable = drawerRef.value.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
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
    class="mobile-topbar sticky top-0 z-30 md:hidden flex items-center justify-between h-14 px-4 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800/60"
  >
    <RouterLink
      to="/home"
      class="inline-flex items-center text-app-red focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red rounded-sm"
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
      class="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-300 hover:text-app-red hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red transition-colors"
    >
      <Bars3Icon class="h-6 w-6" />
    </button>
  </div>

  <Teleport to="body">
    <Transition name="backdrop">
      <div
        v-if="open"
        aria-hidden="true"
        class="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
        @click="closeDrawer"
      ></div>
    </Transition>

    <Transition name="drawer">
      <aside
        v-if="open"
        ref="drawerRef"
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="$t('views.menu.aria_label')"
        class="dark-drawer fixed inset-y-0 right-0 z-50 w-full max-w-[20rem] shadow-2xl flex flex-col md:hidden"
      >
        <!-- Identity strip + close button -->
        <div
          class="safe-pad-top flex items-center gap-3 px-4 pb-4 border-b border-white/5 shrink-0"
        >
          <UserAvatar
            v-if="auth.user?.id"
            :user-id="auth.user.id"
            :size="40"
            :alt="auth.user.name"
          />
          <div
            v-else
            class="h-10 w-10 rounded-full bg-white/5 ring-1 ring-white/10 flex items-center justify-center text-neutral-400 shrink-0"
          >
            {{ userInitial }}
          </div>
          <div class="min-w-0 flex-1">
            <p
              v-if="auth.user?.name"
              class="text-sm font-medium text-white truncate"
            >
              {{ auth.user.name }}
            </p>
            <p
              v-if="auth.user?.email"
              class="text-xs text-neutral-400 truncate"
            >
              {{ auth.user.email }}
            </p>
          </div>
          <button
            ref="closeBtnRef"
            type="button"
            @click="closeDrawer"
            :aria-label="$t('views.menu.close_label')"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-300 hover:text-app-red hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red transition-colors shrink-0"
          >
            <XMarkIcon class="h-5 w-5" />
          </button>
        </div>

        <!-- Nav list (scrollable middle) -->
        <nav class="flex-1 min-h-0 overflow-y-auto py-3" aria-label="Primary">
          <p
            class="px-5 mt-1 mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500"
          >
            {{ $t('views.menu.section_navigation') }}
          </p>
          <RouterLink
            v-for="item in visibleNavItems"
            :key="item.to"
            :to="item.to"
            @click="closeDrawer"
            :class="[
              'relative flex items-center gap-3 px-5 py-3 text-sm transition-colors min-h-[44px]',
              isActive(item.to)
                ? 'text-app-red bg-app-red/10 font-medium'
                : 'text-neutral-300 hover:bg-white/5 hover:text-white',
            ]"
          >
            <span
              v-if="isActive(item.to)"
              aria-hidden="true"
              class="absolute left-2 top-2 bottom-2 w-1 bg-app-red rounded-full"
            ></span>
            <component :is="item.icon" class="h-5 w-5 shrink-0" />
            <span>{{ $t(item.labelKey) }}</span>
          </RouterLink>
        </nav>

        <!-- Footer (pinned, always visible) -->
        <div class="safe-pad-bottom border-t border-white/5 shrink-0">
          <p
            class="px-5 mt-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500"
          >
            {{ $t('views.menu.section_account') }}
          </p>

          <!-- Language row -->
          <div class="flex items-center justify-between px-5 py-2.5">
            <span class="text-sm text-neutral-300">
              {{ $t('views.menu.language_label') }}
            </span>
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
                  'rounded-full px-3 py-1 text-xs font-medium transition tabular-nums focus:outline-hidden focus-visible:ring-2 focus-visible:ring-app-red/60',
                  $i18n.locale === locale
                    ? 'bg-app-red text-white'
                    : 'text-neutral-400 hover:text-neutral-200',
                ]"
              >
                {{ locale.toUpperCase() }}
              </button>
            </div>
          </div>

          <!-- Logout -->
          <button
            type="button"
            @click="auth.logout()"
            class="flex items-center gap-3 w-full px-5 py-3 text-sm text-neutral-300 hover:bg-white/5 hover:text-app-red transition-colors min-h-[44px]"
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
/* Use dynamic viewport units to dodge mobile Safari's address-bar issue. */
.dark-drawer {
  height: 100vh;
  height: 100dvh;
  background-color: rgb(23 23 23);
  background-image: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.04) 1px,
    transparent 1px
  );
  background-size: 24px 24px;
}

.safe-pad-top {
  padding-top: calc(1rem + env(safe-area-inset-top));
}
.safe-pad-bottom {
  padding-bottom: calc(0.5rem + env(safe-area-inset-bottom));
}

.mobile-topbar {
  padding-top: env(safe-area-inset-top);
  height: calc(3.5rem + env(safe-area-inset-top));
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
