<script setup>
import { computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  ArrowLeftStartOnRectangleIcon,
  CogIcon,
  DocumentIcon,
  HomeIcon,
  PencilSquareIcon,
} from '@heroicons/vue/24/outline'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { useAuthStore } from '@/stores/auth.store'
import UserAvatar from '@/components/UserAvatar.vue'
import logo from '@/assets/DocsReader_logo.png'

const route = useRoute()
const auth = useAuthStore()
const { isMobile, setOpenMobile } = useSidebar()

const items = [
  { name: 'home', icon: HomeIcon },
  { name: 'documents', icon: DocumentIcon },
  {
    name: 'manage_documents',
    icon: PencilSquareIcon,
    permission: 'manage-documents',
  },
  { name: 'settings', icon: CogIcon },
]

const visibleItems = computed(() =>
  items.filter(
    ({ permission }) =>
      !permission || auth.user?.permissions?.includes(permission)
  )
)

const isActive = (name) =>
  name === (route.meta.parent ?? route.meta.titleKey ?? route.name)

const buttonClass =
  'h-10 gap-3 p-2.5 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:p-2.5! [&>svg]:size-5'

const closeMobile = () => setOpenMobile(false)
watch(() => route.path, closeMobile)
</script>

<template>
  <Sidebar collapsible="icon">
    <SidebarHeader>
      <RouterLink
        :to="{ name: 'home' }"
        class="flex h-10 items-center gap-2.5 overflow-hidden rounded-md px-1 font-semibold text-sidebar-accent-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        @click="closeMobile"
      >
        <img :src="logo" alt="" class="size-8 shrink-0 rounded-md" />
        {{ $t('app_name') }}
      </RouterLink>
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <nav :aria-label="$t('views.menu.aria_label')">
          <SidebarMenu>
            <SidebarMenuItem v-for="item in visibleItems" :key="item.name">
              <SidebarMenuButton
                as-child
                :is-active="isActive(item.name)"
                :tooltip="$t(`menu.items.${item.name}`)"
                :class="buttonClass"
              >
                <RouterLink :to="{ name: item.name }" @click="closeMobile">
                  <component :is="item.icon" />
                  <span>{{ $t(`menu.items.${item.name}`) }}</span>
                </RouterLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </nav>
      </SidebarGroup>
    </SidebarContent>

    <!-- On desktop the header has the sign out button -->
    <SidebarFooter v-if="isMobile" class="border-t border-sidebar-border">
      <div v-if="auth.user" class="flex items-center gap-3 p-2">
        <UserAvatar :user-id="auth.user.id" :size="36" />
        <div class="min-w-0 text-sm">
          <p class="truncate font-medium text-sidebar-accent-foreground">
            {{ auth.user.name }}
          </p>
          <p class="truncate text-xs">{{ auth.user.email }}</p>
        </div>
      </div>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton :class="buttonClass" @click="auth.logout()">
            <ArrowLeftStartOnRectangleIcon />
            <span>{{ $t('menu.items.logout') }}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </Sidebar>
</template>
