import { onBeforeUnmount, watch } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { useToasts } from '@/composables/useToasts'
import { echo } from '@/echo'

const ASSIGNMENT_EVENT = '.document.assignment.changed'
const READ_EVENT = '.document.read'

const listeners = new Set()
const readListeners = new Set()

export function onDocumentAssignmentChanged(handler) {
  listeners.add(handler)
  return () => listeners.delete(handler)
}

export function onDocumentRead(handler) {
  readListeners.add(handler)
  return () => readListeners.delete(handler)
}

/**
 * Subscribe (once per session) to the current user's private channel and fan
 * the resulting events out to: a toast, plus any view-level listeners that
 * register via `onDocumentAssignmentChanged`.
 */
export function useGlobalRealtime() {
  const auth = useAuthStore()
  const toasts = useToasts()

  let currentUserId = null

  function subscribe(userId) {
    const echoInstance = echo()
    if (!echoInstance || !userId) return

    echoInstance
      .private(`users.${userId}`)
      .listen(ASSIGNMENT_EVENT, (payload) => {
        toasts.pushToast({
          message: payload.assigned
            ? `You have been assigned to "${payload.documentName}".`
            : `You have been removed from "${payload.documentName}".`,
          type: payload.assigned ? 'success' : 'info',
        })

        listeners.forEach((handler) => {
          try {
            handler(payload)
          } catch (err) {
            console.error('Realtime listener failed', err)
          }
        })
      })
      .listen(READ_EVENT, (payload) => {
        readListeners.forEach((handler) => {
          try {
            handler(payload)
          } catch (err) {
            console.error('Realtime read listener failed', err)
          }
        })
      })

    currentUserId = userId
  }

  function unsubscribe() {
    const echoInstance = echo()
    if (echoInstance && currentUserId) {
      echoInstance.leave(`users.${currentUserId}`)
    }
    currentUserId = null
  }

  watch(
    () => (auth.isAuthenticated ? auth.user?.id : null),
    (userId) => {
      unsubscribe()
      if (userId) subscribe(userId)
    },
    { immediate: true }
  )

  onBeforeUnmount(unsubscribe)
}
