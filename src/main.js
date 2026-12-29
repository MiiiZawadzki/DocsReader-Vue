import '@fontsource-variable/inter'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import i18nInstance from './utils/i18n.js'
import axios from 'axios'
import { useAuthStore } from './stores/auth.store'
import { createEcho } from './echo'

import App from './App.vue'
import router from './router'

import vCan from './directives/can'

axios.defaults.baseURL = import.meta.env.VITE_API_URL
axios.defaults.withCredentials = true

const app = createApp(App)

app.use(i18nInstance)
app.use(createPinia())
const authStore = useAuthStore()
await authStore.user()
if (authStore.isAuthenticated) {
  createEcho()
}
app.use(router)
app.use(vCan)

app.mount('#app')

axios.interceptors.request.use((config) => {
  const locale = i18nInstance.global.locale
  config.headers['Accept-Language'] = locale
  return config
})

// Transparent JWT refresh: on a single 401 we try /api/refresh once and replay
// the original request. Anything past that bubbles up so the router can punt
// the user back to /login.
let refreshInFlight = null
axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const status = error.response?.status
    const url = original?.url ?? ''

    if (
      status !== 401 ||
      original?._retry ||
      url.endsWith('/api/login') ||
      url.endsWith('/api/refresh') ||
      url.endsWith('/api/logout')
    ) {
      return Promise.reject(error)
    }

    original._retry = true
    refreshInFlight = refreshInFlight ?? axios.post('/api/refresh').finally(() => {
      refreshInFlight = null
    })

    try {
      await refreshInFlight
      return axios(original)
    } catch (refreshError) {
      const store = useAuthStore()
      store.user = null
      store.isAuthenticated = false
      router.push('/login')
      return Promise.reject(refreshError)
    }
  },
)

router.afterEach((to) => {
  const t = i18nInstance.global.t
  const titleKey = to.meta?.titleKey ?? to.name
  let title = t('app_name')

  if (titleKey) {
    title += ` - ${t(`menu.items.${titleKey}`)}`
  }

  const status = to.params?.status
  if (status && ['unread', 'read'].includes(status)) {
    title += ` · ${t(`views.documents.segments.${status}`)}`
  }

  document.title = title
})
