<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

const route = useRoute()
const title = computed(() => route.meta.titleKey ?? route.name)
</script>

<template>
  <Breadcrumb :aria-label="$t('views.menu.breadcrumbs_label')">
    <BreadcrumbList class="flex-nowrap">
      <template v-if="route.meta.parent">
        <BreadcrumbItem class="shrink-0 max-md:hidden">
          <BreadcrumbLink as-child>
            <RouterLink :to="{ name: route.meta.parent }">
              {{ $t(`menu.items.${route.meta.parent}`) }}
            </RouterLink>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator class="max-md:hidden" />
      </template>
      <BreadcrumbItem v-if="title" class="min-w-0">
        <BreadcrumbPage class="truncate font-medium">
          {{ $t(`menu.items.${title}`) }}
        </BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</template>
