<script setup>
import AccountDataForm from '@/components/settings/AccountDataForm.vue'
import SettingsProfile from '@/components/settings/SettingsProfile.vue'
import AuthorizeRequestForm from '@/components/settings/AuthorizeRequestForm.vue'
import { ref } from 'vue'
import axios from 'axios'

defineProps({
  user: Object,
  isLoading: Boolean,
})

const userData = ref({
  name: '',
  email: '',
  password: '',
})

let url = ''
let bodyFormData = new FormData()

const errors = ref([])
const success = ref('')

const authorization = ref(false)

const updateName = (newUserName) => {
  authorization.value = true
  bodyFormData.append('name', newUserName)
  url = '/api/settings/user/name'
}

const updateEmail = (newUserEmail) => {
  authorization.value = true
  bodyFormData.append('email', newUserEmail)
  url = '/api/settings/user/email'
}

const updatePassword = (newUserPassword) => {
  authorization.value = true
  bodyFormData.append('password', newUserPassword)
  url = '/api/settings/user/password'
}

const authorizationCancel = () => {
  authorization.value = false
  errors.value = []
  bodyFormData = new FormData()
}

const submitData = async (passwordVerification) => {
  try {
    errors.value = []
    success.value = ''

    bodyFormData.set('password_verification', passwordVerification)

    const response = await axios.post(url, bodyFormData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    success.value = response.data.message
    authorization.value = false
    bodyFormData = new FormData()
    url = ''
  } catch (error) {
    if (error.hasOwnProperty('response')) {
      errors.value.push(error.response.data.message)
    } else {
      errors.value.push(i18n.t('errors.auth'))
    }
  }
}
</script>
<template>
  <div
    :class="[
      success !== '' ? 'block' : 'hidden',
      'bg-green-100 border rounded-xl my-3 p-5',
    ]"
  >
    <p class="text-neutral-700">{{ success }}</p>
  </div>
  <div class="flex flex-col md:flex-row gap-10">
    <SettingsProfile :user="user" v-if="!isLoading && !authorization" />
    <AccountDataForm
      :user="user"
      v-if="!authorization"
      @save-name-btn-clicked="updateName"
      @save-email-btn-clicked="updateEmail"
      @save-password-btn-clicked="updatePassword"
    />
  </div>
  <AuthorizeRequestForm
    :errors="errors"
    v-if="authorization"
    @cancel-btn-clicked="authorizationCancel"
    @authorize-btn-clicked="submitData"
  />
</template>
