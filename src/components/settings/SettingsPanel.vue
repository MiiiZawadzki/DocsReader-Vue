<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import axios from 'axios'
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

import AccountDataForm from '@/components/settings/AccountDataForm.vue'
import SettingsProfile from '@/components/settings/SettingsProfile.vue'
import AuthorizeRequestForm from '@/components/settings/AuthorizeRequestForm.vue'

defineProps({
  user: Object,
  isLoading: Boolean,
})

const { t } = useI18n()

const errors = ref([])
const success = ref('')
const authorization = ref(false)

let url = ''
let bodyFormData = new FormData()

const updateName = (newUserName) => {
  authorization.value = true
  bodyFormData = new FormData()
  bodyFormData.append('name', newUserName)
  url = '/api/settings/user/name'
}
const updateEmail = (newUserEmail) => {
  authorization.value = true
  bodyFormData = new FormData()
  bodyFormData.append('email', newUserEmail)
  url = '/api/settings/user/email'
}
const updatePassword = (newUserPassword) => {
  authorization.value = true
  bodyFormData = new FormData()
  bodyFormData.append('password', newUserPassword)
  url = '/api/settings/user/password'
}

const authorizationCancel = () => {
  authorization.value = false
  errors.value = []
  bodyFormData = new FormData()
  url = ''
}

const submitData = async (passwordVerification) => {
  try {
    errors.value = []
    success.value = ''

    bodyFormData.set('password_verification', passwordVerification)

    const response = await axios.post(url, bodyFormData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    success.value = response.data.message
    authorization.value = false
    bodyFormData = new FormData()
    url = ''
  } catch (error) {
    if (error?.response?.data?.message) {
      errors.value.push(error.response.data.message)
    } else {
      errors.value.push(t('errors.auth'))
    }
  }
}
</script>

<template>
  <!-- Success / error toasts -->
  <div
    v-if="success"
    class="mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 ring-1 ring-emerald-200/60 px-4 py-3"
    role="status"
  >
    <CheckCircleIcon
      class="h-5 w-5 text-emerald-600 mt-0.5 shrink-0"
      stroke-width="2"
    />
    <p class="text-sm text-emerald-800">{{ success }}</p>
    <button
      type="button"
      @click="success = ''"
      class="ms-auto text-emerald-700/70 hover:text-emerald-900"
      aria-label="Dismiss"
    >
      <XMarkIcon class="h-4 w-4" />
    </button>
  </div>

  <div
    v-if="!authorization && errors.length"
    class="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 ring-1 ring-red-200/70 px-4 py-3"
    role="alert"
  >
    <ExclamationTriangleIcon
      class="h-5 w-5 text-red-600 mt-0.5 shrink-0"
      stroke-width="2"
    />
    <ul class="text-sm text-red-800 space-y-0.5">
      <li v-for="error in errors" :key="error">{{ error }}</li>
    </ul>
    <button
      type="button"
      @click="errors = []"
      class="ms-auto text-red-700/70 hover:text-red-900"
      aria-label="Dismiss"
    >
      <XMarkIcon class="h-4 w-4" />
    </button>
  </div>

  <template v-if="authorization">
    <AuthorizeRequestForm
      :errors="errors"
      @cancel-btn-clicked="authorizationCancel"
      @authorize-btn-clicked="submitData"
    />
  </template>
  <template v-else>
    <div
      class="grid grid-cols-1 lg:grid-cols-[20rem_minmax(0,1fr)] gap-6 lg:gap-10 items-start"
    >
      <SettingsProfile v-if="!isLoading" :user="user" />
      <AccountDataForm
        :user="user"
        @save-name-btn-clicked="updateName"
        @save-email-btn-clicked="updateEmail"
        @save-password-btn-clicked="updatePassword"
      />
    </div>
  </template>
</template>
