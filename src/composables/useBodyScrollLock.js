import { watch, onBeforeUnmount } from 'vue'

export function useBodyScrollLock(openRef) {
  let previousOverflow = ''

  watch(
    openRef,
    (open) => {
      if (typeof document === 'undefined') return
      if (open) {
        previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = previousOverflow
      }
    },
    { immediate: true }
  )

  onBeforeUnmount(() => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = previousOverflow
  })
}
