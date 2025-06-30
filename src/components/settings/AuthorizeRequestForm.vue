<script setup>
import { ShieldCheckIcon } from '@heroicons/vue/24/outline'
import { ref } from 'vue'

defineProps({
  errors: Array,
})

const passwordVerification = ref('')

const emit = defineEmits(['cancel-btn-clicked', 'authorize-btn-clicked'])

const cancelButtonClicked = async () => {
  emit('cancel-btn-clicked')
}

const authorizeButtonClicked = async () => {
  emit('authorize-btn-clicked', passwordVerification.value)
}
</script>
<template>
  <div
    :class="[
      errors.length ? 'block' : 'hidden',
      'bg-red-100 border rounded-xl my-3 p-5',
    ]"
  >
    <p class="text-neutral-700" v-for="error in errors" :key="error">
      {{ error }}
    </p>
  </div>
  <div class="flex flex-col rounded-lg shadow-md bg-white p-8 w-full">
    <h3 class="flex items-center justify-center text-neutral-500 text-xl mb-4">
      <ShieldCheckIcon class="h-8 w-8 me-2" />
      {{ $t('views.settings.authorization.title') }}
    </h3>
    <div class="flex flex-col">
      <label for="password" class="text-neutral-800 mb-1">
        {{ $t('views.settings.authorization.password_name') }}
      </label>
      <input
        id="password"
        type="password"
        class="border rounded-lg px-3 py-2"
        :placeholder="$t('views.settings.authorization.password_name')"
        v-model="passwordVerification"
        required
      />
      <small class="text-neutral-600">
        {{ $t('views.settings.authorization.password_description') }}
      </small>
    </div>
    <div class="flex flex-col justify-center items-center">
      <button
        type="button"
        @click="authorizeButtonClicked"
        class="border-b-2 border-neutral-600 py-1 px-6 hover:bg-neutral-300 w-fit"
      >
        {{ $t('views.settings.authorization.authorize') }}
      </button>

      <button
        type="button"
        @click="cancelButtonClicked"
        class="text-xs text-neutral-500 mt-4 border-b-2 border-neutral-400 py-1 px-3 hover:bg-neutral-300"
      >
        {{ $t('views.settings.authorization.cancel') }}
      </button>
    </div>
  </div>
</template>
