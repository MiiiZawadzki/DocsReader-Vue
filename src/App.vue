<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue';

import Menu from '@/components/Menu.vue';
import ResponsiveMenu from '@/components/ResponsiveMenu.vue'
import LocaleChanger from '@/components/LocaleChanger.vue';
import LogoutButton from '@/components/LogoutButton.vue'

const route = useRoute()
const showHeader = computed(() => !route.meta.guestPage)

</script>

<template>

    <div class="flex h-screen bg-gray-100">

        <!-- sidebar -->
        <Menu :showHeader="showHeader" />

        <!-- Main content -->
        <div v-if="showHeader" class="flex flex-col flex-1 overflow-y-auto">
            <ResponsiveMenu />

            <div class="min-w-full h-screen">
                <div class="hidden justify-end md:flex">
                    <LocaleChanger />
                    <LogoutButton />
                </div>
                <RouterView />
            </div>
        </div>
        <div v-else class="min-w-full">
            <RouterView />
        </div>
    </div>
</template>
