<script setup>
import { NewspaperIcon, DocumentTextIcon, ClockIcon } from '@heroicons/vue/24/outline';
import WelcomeCard from '@/components/WelcomeCard.vue'
import { useAuthStore } from '@/stores/auth.store';

const authStore = useAuthStore();

</script>

<template>
  <div class="flex col flex-col justify-center items-center mt-24">
    <div>
      <h1 class="text-5xl font-thin"> {{ $t('views.home.message', { name: authStore.user.name }) }}</h1>
    </div>

    <div class="flex grid grid-cols-auto md:grid-cols-2 xl:grid-cols-3 my-4 mx-10 mt-16">
      <WelcomeCard cardLink="/">
        <h2 class="flex items-center text-3xl font-light">
          <NewspaperIcon class="h-8 w-8 me-4" />Lorem ipsum
        </h2>
        <p class="mt-4">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse culpa voluptatem provident?
          Architecto provident necessitatibus perspiciatis tempora dolores.</p>
      </WelcomeCard>
      <WelcomeCard cardLink="/">
        <h2 class="flex items-center text-3xl font-light">
          <DocumentTextIcon class="h-8 w-8 me-4" />Dolor sit
        </h2>
        <p class="mt-4">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse culpa voluptatem provident?
          Architecto provident necessitatibus perspiciatis tempora dolores.</p>
      </WelcomeCard>
      <WelcomeCard cardLink="/">
        <h2 class="flex items-center text-3xl font-light">
          <ClockIcon class="h-8 w-8 me-4" />Amet consectetur
        </h2>
        <p class="mt-4">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse culpa voluptatem provident?
          Architecto provident necessitatibus perspiciatis tempora dolores.</p>
      </WelcomeCard>
    </div>
  </div>
</template>
