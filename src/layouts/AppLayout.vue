<script setup>
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { SIDEBAR_COOKIE_NAME } from '@/components/ui/sidebar/utils'
import AppBreadcrumbs from '@/components/layout/AppBreadcrumbs.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import LocaleChanger from '@/components/LocaleChanger.vue'
import LogoutButton from '@/components/LogoutButton.vue'

// Collapsed until the user expands it; the sidebar keeps the choice in a cookie
const defaultOpen = document.cookie.includes(`${SIDEBAR_COOKIE_NAME}=true`)
</script>

<template>
  <SidebarProvider :default-open="defaultOpen">
    <AppSidebar />

    <div class="flex min-w-0 flex-1 flex-col">
      <header
        class="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-canvas px-4 md:static"
      >
        <SidebarTrigger class="-ml-2 hover:bg-border" />
        <div aria-hidden="true" class="mr-1 h-4 w-px bg-border"></div>
        <AppBreadcrumbs class="min-w-0 flex-1" />
        <LocaleChanger class="shrink-0" />
        <LogoutButton class="ml-2 max-md:hidden" />
      </header>

      <main class="bg-dots flex-1 overflow-x-clip px-4 py-8 md:p-9">
        <slot />
      </main>
    </div>
  </SidebarProvider>
</template>
