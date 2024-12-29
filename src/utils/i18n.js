import { createI18n } from 'vue-i18n';

import en from '@/locales/en.json';
import pl from '@/locales/pl.json';


const messages = { en, pl };

const instance = createI18n({
  locale: 'en',
  fallbackLocale: 'en',
  messages
});

export default instance;

export const i18n = instance.global;
