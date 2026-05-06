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
axios.defaults.withXSRFToken = true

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

router.afterEach((to) => {
  const titleKey = to.name

  if (titleKey) {
    const translatedTitle = i18nInstance.global.t(`menu.items.${titleKey}`)
    document.title = `${i18nInstance.global.t(`app_name`)} - ${translatedTitle}`
  } else {
    document.title = i18nInstance.global.t(`app_name`)
  }
})
