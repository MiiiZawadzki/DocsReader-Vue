<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  user: Object,
})
const emit = defineEmits(['save-btn-clicked'])

const saveNameButtonClicked = async () => {
  emit('save-name-btn-clicked', userData.value.name)
}

const saveEmailButtonClicked = async () => {
  emit('save-email-btn-clicked', userData.value.email)
}

const savePasswordButtonClicked = async () => {
  emit('save-password-btn-clicked', userData.value.password)
}

const userData = ref({
  name: '',
  email: '',
  password: '',
})

const updateUserData = (user) => {
  if (user) {
    userData.value = {
      name: user.name || '',
      email: user.email || '',
      password: user.password || '',
    }
  }
}

updateUserData(props.user)

watch(
  () => props.user,
  (newUser) => {
    updateUserData(newUser)
  },
  { deep: true, immediate: true }
)
</script>

<template>
  <div class="flex flex-col gap-5 w-full p-5">
    <div class="flex flex-row justify-between items-center gap-5">
      <div class="flex flex-col w-full">
        <label for="name" class="text-neutral-800 mb-1">
          {{ $t('views.settings.fields.name.name') }}
        </label>
        <input
          id="name"
          type="text"
          class="border rounded-lg px-3 py-2"
          :placeholder="$t('views.settings.fields.name.name')"
          v-model="user.name"
          required
        />
        <small class="text-neutral-600">
          {{ $t('views.settings.fields.name.description') }}
        </small>
      </div>
      <div class="flex items-center justify-center">
        <button
          type="button"
          @click="saveNameButtonClicked"
          class="border-b-2 border-neutral-600 py-1 px-6 hover:bg-neutral-300 w-fit"
        >
          {{ $t('views.settings.fields.save') }}
        </button>
      </div>
    </div>

    <div class="flex flex-row justify-between items-center gap-5">
      <div class="flex flex-col w-full">
        <label for="email" class="text-neutral-800 mb-1">
          {{ $t('views.settings.fields.email.name') }}
        </label>
        <input
          id="email"
          type="email"
          class="border rounded-lg px-3 py-2"
          :placeholder="$t('views.settings.fields.email.name')"
          v-model="user.email"
          required
        />
        <small class="text-neutral-600">
          {{ $t('views.settings.fields.email.description') }}
        </small>
      </div>
      <div class="flex items-center justify-center">
        <button
          type="button"
          @click="saveEmailButtonClicked"
          class="border-b-2 border-neutral-600 py-1 px-6 hover:bg-neutral-300 w-fit"
        >
          {{ $t('views.settings.fields.save') }}
        </button>
      </div>
    </div>

    <div class="flex flex-row justify-between items-center gap-5">
      <div class="flex flex-col w-full">
        <label for="password" class="text-neutral-800 mb-1">
          {{ $t('views.settings.fields.password.name') }}
        </label>
        <input
          id="password"
          type="password"
          class="border rounded-lg px-3 py-2"
          :placeholder="$t('views.settings.fields.password.name')"
          v-model="user.password"
          required
        />
        <small class="text-neutral-600">
          {{ $t('views.settings.fields.password.description') }}
        </small>
      </div>
      <div class="flex items-center justify-center">
        <button
          type="button"
          @click="savePasswordButtonClicked"
          class="border-b-2 border-neutral-600 py-1 px-6 hover:bg-neutral-300 w-fit"
        >
          {{ $t('views.settings.fields.save') }}
        </button>
      </div>
    </div>
  </div>
</template>
