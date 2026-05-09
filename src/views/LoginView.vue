<script setup>
import lines from '@/assets/lines.svg'
import BackButton from '@/components/BackButton.vue'
import LocaleChanger from '@/components/LocaleChanger.vue'
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
const email = ref('')
const password = ref('')

const handleLogin = () => {
  authStore.login({ email: email.value, password: password.value })
}

onMounted(async () => {
  authStore.clearErrors()
})
</script>

<template>
  <div class="auth-bg flex flex-col min-h-screen">
    <!-- Top bar -->
    <div
      class="flex items-center justify-between gap-2 px-6 py-3"
    >
      <BackButton to="/" />
      <LocaleChanger />
    </div>

    <!-- Centered form card -->
    <div class="flex-1 flex items-center justify-center px-4 py-10">
      <div
        class="w-full max-w-md bg-white rounded-2xl ring-1 ring-neutral-200 shadow-sm p-8 md:p-10"
      >
        <!-- Brand mark -->
        <div class="mb-8">
          <h2 class="text-sm font-medium tracking-wide text-neutral-700">
            {{ $t('app_name') }}
          </h2>
          <img :src="lines" alt="" aria-hidden="true" class="h-2 mt-2" />
        </div>

        <!-- Title -->
        <h1
          class="text-3xl font-extralight tracking-tight text-neutral-900 mb-6"
        >
          {{ $t('views.login.sign_in_button') }}
        </h1>

        <!-- Flash success -->
        <div
          v-if="authStore.flash !== ''"
          class="bg-emerald-50 ring-1 ring-emerald-200 rounded-xl p-4 mb-5"
        >
          <p class="text-sm text-emerald-800">{{ authStore.flash }}</p>
        </div>

        <!-- Errors -->
        <div
          v-if="authStore.errors.value"
          class="bg-red-50 ring-1 ring-red-200 rounded-xl p-4 mb-5"
        >
          <p
            v-for="error in authStore.errors.value"
            :key="error"
            class="text-sm text-red-800"
          >
            {{ error }}
          </p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label
              for="email"
              class="block text-sm font-medium text-neutral-700 mb-1.5"
            >
              {{ $t('views.login.email') }}
            </label>
            <input
              id="email"
              type="email"
              v-model="email"
              :placeholder="$t('views.login.email')"
              required
              class="w-full bg-white ring-1 ring-neutral-200 rounded-lg px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-app-red/40 transition"
            />
            <small class="block mt-1.5 text-xs text-neutral-500">
              {{ $t('views.login.email_help') }}
            </small>
          </div>

          <div>
            <label
              for="password"
              class="block text-sm font-medium text-neutral-700 mb-1.5"
            >
              {{ $t('views.login.password') }}
            </label>
            <input
              id="password"
              type="password"
              v-model="password"
              :placeholder="$t('views.login.password')"
              required
              class="w-full bg-white ring-1 ring-neutral-200 rounded-lg px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-app-red/40 transition"
            />
            <small class="block mt-1.5 text-xs text-neutral-500">
              {{ $t('views.login.password_help') }}
            </small>
          </div>

          <button
            type="submit"
            class="group relative flex w-1/2 mx-auto items-center justify-center gap-2 bg-transparent text-base font-medium text-neutral-800 hover:text-app-red focus-within:text-app-red px-4 py-3 transition-colors focus:outline-none"
          >
            <span>{{ $t('views.login.sign_in_button') }}</span>
            <ArrowRightIcon
              class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
            <span
              aria-hidden="true"
              class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-neutral-300"
            ></span>
            <span
              aria-hidden="true"
              class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-app-red origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-300 ease-out"
            ></span>
          </button>

          <p class="text-center text-sm text-neutral-600">
            {{ $t('views.login.register_text') }}
            <RouterLink
              to="/register"
              class="text-app-red hover:underline font-medium"
            >
              {{ $t('views.login.sign_up') }}
            </RouterLink>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-bg {
  --crosshair: url("data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 18 18'><path d='M9 0v18M0 9h18' stroke='%230f172a' stroke-opacity='0.15' stroke-width='1'/></svg>");

  background-color: #f3f4f6;
  background-image:
    var(--crosshair),
    var(--crosshair),
    radial-gradient(
      circle,
      rgba(15, 23, 42, 0.1) 1px,
      transparent 1px
    );
  background-repeat:
    no-repeat,
    no-repeat,
    repeat;
  background-position:
    24px calc(100% - 24px),
    calc(100% - 24px) calc(100% - 24px),
    0 0;
  background-size:
    18px 18px,
    18px 18px,
    24px 24px;
}
</style>
