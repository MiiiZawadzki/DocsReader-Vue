import { reactive } from 'vue'

const state = reactive({
  toasts: [],
})

let nextId = 1

export function useToasts() {
  function pushToast({ message, type = 'info', timeout = 4500 }) {
    const id = nextId++
    state.toasts.push({ id, message, type })
    if (timeout > 0) {
      setTimeout(() => dismissToast(id), timeout)
    }
    return id
  }

  function dismissToast(id) {
    const idx = state.toasts.findIndex((t) => t.id === id)
    if (idx !== -1) state.toasts.splice(idx, 1)
  }

  return { toasts: state.toasts, pushToast, dismissToast }
}
