<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import UnderlineButton from '@/components/UnderlineButton.vue'

const props = defineProps({
  user: Object,
})
const emit = defineEmits([
  'save-name-btn-clicked',
  'save-email-btn-clicked',
  'save-password-btn-clicked',
])

const editingField = ref(null)
const draft = ref('')
const inputRef = ref(null)

const fields = computed(() => [
  {
    key: 'name',
    label: 'views.settings.fields.name.name',
    description: 'views.settings.fields.name.description',
    placeholder: 'views.settings.fields.name.placeholder',
    type: 'text',
    value: props.user?.name ?? '',
    display: props.user?.name ?? '',
    autocomplete: 'name',
  },
  {
    key: 'email',
    label: 'views.settings.fields.email.name',
    description: 'views.settings.fields.email.description',
    placeholder: 'views.settings.fields.email.placeholder',
    type: 'email',
    value: props.user?.email ?? '',
    display: props.user?.email ?? '',
    autocomplete: 'email',
  },
  {
    key: 'password',
    label: 'views.settings.fields.password.name',
    description: 'views.settings.fields.password.description',
    placeholder: 'views.settings.fields.password.placeholder',
    type: 'password',
    value: '',
    display: '••••••••',
    autocomplete: 'new-password',
  },
])

const startEdit = async (field) => {
  editingField.value = field.key
  draft.value = field.type === 'password' ? '' : field.value
  await nextTick()
  inputRef.value?.focus()
  inputRef.value?.select?.()
}

const cancelEdit = () => {
  editingField.value = null
  draft.value = ''
}

const canSubmit = computed(() => {
  if (!editingField.value) return false
  if (editingField.value === 'password') return draft.value.length > 0
  const current =
    editingField.value === 'name'
      ? (props.user?.name ?? '')
      : (props.user?.email ?? '')
  return draft.value.trim().length > 0 && draft.value.trim() !== current.trim()
})

const submitEdit = () => {
  if (!canSubmit.value) return
  const value = draft.value.trim()
  switch (editingField.value) {
    case 'name':
      emit('save-name-btn-clicked', value)
      break
    case 'email':
      emit('save-email-btn-clicked', value)
      break
    case 'password':
      emit('save-password-btn-clicked', value)
      break
  }
}

watch(
  () => props.user,
  () => {
    editingField.value = null
    draft.value = ''
  },
  { deep: true }
)
</script>

<template>
  <section>
    <header class="mb-3 px-1">
      <p
        class="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400"
      >
        {{ $t('views.settings.sections.account') }}
      </p>
      <p class="mt-1 text-sm text-neutral-500">
        {{ $t('views.settings.sections.account_help') }}
      </p>
    </header>

    <ul
      class="bg-white ring-1 ring-neutral-200 rounded-2xl shadow-xs divide-y divide-neutral-100 overflow-hidden"
    >
      <li v-for="field in fields" :key="field.key" class="px-5 py-4 md:px-6">
        <!-- Display row -->
        <div v-if="editingField !== field.key" class="flex items-center gap-4">
          <p
            class="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-neutral-400"
          >
            {{ $t(field.label) }}
          </p>
          <p
            class="flex-1 min-w-0 text-sm text-neutral-900 truncate"
            :class="
              field.key === 'password' ? 'tabular-nums text-neutral-500' : ''
            "
          >
            {{ field.display || '—' }}
          </p>
          <UnderlineButton type="button" @click="startEdit(field)">
            {{ $t('views.settings.fields.edit') }}
          </UnderlineButton>
        </div>

        <!-- Edit row -->
        <div v-else class="flex flex-col gap-3">
          <label
            :for="`edit_${field.key}`"
            class="block text-xs font-medium uppercase tracking-wider text-neutral-500"
          >
            {{ $t(field.label) }}
          </label>
          <input
            :id="`edit_${field.key}`"
            ref="inputRef"
            v-model="draft"
            :type="field.type"
            :placeholder="$t(field.placeholder)"
            :autocomplete="field.autocomplete"
            class="form-input"
            @keydown.enter.prevent="submitEdit"
            @keydown.esc="cancelEdit"
          />
          <small class="text-xs text-neutral-500">
            {{ $t(field.description) }}
          </small>
          <div
            class="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-4 mt-1"
          >
            <UnderlineButton type="button" @click="cancelEdit">
              {{ $t('views.settings.fields.cancel') }}
            </UnderlineButton>
            <UnderlineButton
              type="button"
              :disabled="!canSubmit"
              @click="submitEdit"
            >
              {{ $t('views.settings.fields.save') }}
            </UnderlineButton>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.form-input {
  width: 100%;
  background-color: white;
  border-radius: 0.625rem;
  padding: 0.625rem 0.875rem;
  font-size: 0.875rem;
  color: rgb(23 23 23);
  box-shadow: inset 0 0 0 1px rgb(229 229 229);
  transition: box-shadow 150ms ease;
}
.form-input::placeholder {
  color: rgb(163 163 163);
}
.form-input:hover {
  box-shadow: inset 0 0 0 1px rgb(212 212 212);
}
.form-input:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px #c72772;
}
</style>
