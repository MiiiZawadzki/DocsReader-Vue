import { createI18n } from 'vue-i18n';

import en from '@/locales/en.json';
import pl from '@/locales/pl.json';

const locale = localStorage.getItem('app-locale') || 'en';

const messages = { en, pl };

const instance = createI18n({
  locale: locale,
  fallbackLocale: 'en',
  messages
});

export default instance;

export const i18n = instance.global;
