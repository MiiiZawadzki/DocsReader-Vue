<script setup>
import lines from '@/assets/lines.svg'
import LocaleChanger from '@/components/LocaleChanger.vue'
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <div class="flex header bg-color justify-end items-baseline paper">
    <LocaleChanger />
    <RouterLink
      to="/login"
      class="flex justify-center items-center text-neutral-900 w-fit h-fit bg-neutral-100 border-neutral-500 cursor-pointer border-b-2 m-3 py-2 px-3 text-nowrap hover:bg-neutral-300"
    >
      <ArrowRightStartOnRectangleIcon class="h-5 me-1" />
      {{ $t('views.welcome.sign_in') }}
    </RouterLink>
  </div>
  <div class="flex content bg-color paper">
    <div
      class="grid grid-cols-1 xl:grid-cols-2 flex justify-center items-center content-center mx-4 xl:mx-32 mt-20"
    >
      <div>
        <h1 class="text-6xl xl:text-8xl font-bold mb-2 xl:mb-0">
          {{ $t('app_name') }}
        </h1>
      </div>
      <div
        class="flex flex-col justify-center align-items-center content-center ml-0 xl:ml-10"
      >
        <h1 class="text-xl md:w-9/12 xl:w-full">
          {{ $t('views.welcome.app_description') }}
        </h1>
      </div>

      <div>
        <img :src="lines" alt="" class="h-10 mt-20" />
        <a
          href=""
          class="flex justify-center items-center text-neutral-900 w-fit h-fit border-neutral-500 cursor-pointer border-b-2 mt-10 py-2 px-3 text-nowrap hover:bg-neutral-300"
        >
          {{ $t('views.welcome.details_button') }}
          &rarr;
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-color {
  background-color: #ededed;
}

.content {
  height: 90vh;
}

.paper {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.3'%3E%3Cpath opacity='.5' d='M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9zm-1 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9z'/%3E%3Cpath d='M6 5V0H5v5H0v1h5v94h1V6h94V5H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.header {
  height: 10vh;
}
</style>
