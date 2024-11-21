import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'

import App from './App.vue'
import router from './router'

import en from './locales/en.json';
import pl from './locales/pl.json';

import vCan from './directives/can';

const messages = { en, pl };

const i18n = createI18n({
    locale: 'en',
    fallbackLocale: 'en',
    messages
  })

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(vCan)

app.mount('#app')
