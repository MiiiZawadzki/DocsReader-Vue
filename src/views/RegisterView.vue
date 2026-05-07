<script setup>
import lines from '@/assets/lines.svg'
import BackButton from '@/components/BackButton.vue'
import LocaleChanger from '@/components/LocaleChanger.vue'
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')

const handleRegister = () => {
  authStore.register({
    name: name.value,
    email: email.value,
    password: password.value,
    password_confirmation: password_confirmation.value,
  })
}

onMounted(async () => {
  authStore.clearErrors()
})
</script>

<template>
  <div
    class="flex header items-center justify-between gap-2 px-6 py-3 bg-color thin-paper"
  >
    <BackButton to="/" />
    <LocaleChanger />
  </div>

  <div class="flex flex-col items-center content bg-color thin-paper">
    <div class="flex flex-col h-full justify-center">
      <div class="border border-4 rounded-xl bg-white p-10 m-1">
        <div class="w-full flex flex-col items-start mb-4">
          <div>
            <h1 class="text-md font-bold mb-1 xl:mb-0">{{ $t('app_name') }}</h1>
            <img :src="lines" alt="" class="h-2 mt-2" />
          </div>
        </div>

        <h1 class="text-2xl font-bold mb-2 text-center">
          {{ $t('views.register.sign_up_button') }}
        </h1>
        <div
          :class="[
            authStore.errors.value ? 'block' : 'hidden',
            'bg-red-100 border rounded-xl m-6 p-5',
          ]"
        >
          <p
            class="text-neutral-700"
            v-for="error in authStore.errors.value"
            :key="error"
          >
            {{ error }}
          </p>
        </div>
        <form
          @submit.prevent="handleRegister"
          class="grid grid-cols-1 xl:grid-cols-2 mb-4"
        >
          <div class="flex flex-col m-3">
            <label for="name" class="mx-3 text-neutral-800 mb-1">{{
              $t('views.register.name')
            }}</label>
            <input
              id="name"
              type="text"
              class="border rounded-lg mx-3 px-3 py-2"
              v-model="name"
              :placeholder="$t('views.register.name')"
              required
            />
            <small class="mx-3 text-neutral-600">{{
              $t('views.register.name_help')
            }}</small>
          </div>
          <div class="flex flex-col m-3">
            <label for="email" class="mx-3 text-neutral-800 mb-1">{{
              $t('views.register.email')
            }}</label>
            <input
              id="email"
              type="email"
              class="border rounded-lg mx-3 px-3 py-2"
              v-model="email"
              :placeholder="$t('views.register.email')"
              required
            />
            <small class="mx-3 text-neutral-600">{{
              $t('views.register.email_help')
            }}</small>
          </div>
          <div class="flex flex-col m-3">
            <label for="password" class="mx-3 text-neutral-800 mb-1">{{
              $t('views.register.password')
            }}</label>
            <input
              id="password"
              type="password"
              class="border rounded-lg mx-3 px-3 py-2"
              v-model="password"
              :placeholder="$t('views.register.password')"
              required
            />
            <small class="mx-3 text-neutral-600">{{
              $t('views.register.password_help')
            }}</small>
          </div>
          <div class="flex flex-col m-3">
            <label for="password" class="mx-3 text-neutral-800 mb-1">
              {{ $t('views.register.password_confirmation') }}
            </label>
            <input
              id="password_confirmation"
              type="password"
              class="border rounded-lg mx-3 px-3 py-2"
              v-model="password_confirmation"
              :placeholder="$t('views.register.password_confirmation')"
              required
            />
            <small class="mx-3 text-neutral-600">{{
              $t('views.register.password_confirmation_help')
            }}</small>
          </div>
          <div class="flex flex-col m-3 xl:col-span-2">
            <div class="w-full flex flex-row justify-center items-center">
              <button
                type="submit"
                class="flex justify-center items-center bg-neutral-100 text-neutral-900 w-1/2 h-fit border-neutral-500 cursor-pointer border-b-2 py-3 px-6 m-6 text-nowrap hover:bg-neutral-300"
              >
                {{ $t('views.register.sign_up_button') }}
              </button>
            </div>
            <div class="w-full flex flex-row justify-center items-center">
              <h6>
                {{ $t('views.register.login_text') }}
                <RouterLink class="text-blue-600" to="/login">
                  {{ $t('views.register.sign_in') }}
                </RouterLink>
              </h6>
            </div>
          </div>
        </form>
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

.thin-paper {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23D9D9D9' fill-opacity='0.4'%3E%3Cpath opacity='.5' d='M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9zm-1 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9z'/%3E%3Cpath d='M6 5V0H5v5H0v1h5v94h1V6h94V5H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.header {
  height: 10vh;
}
</style>
