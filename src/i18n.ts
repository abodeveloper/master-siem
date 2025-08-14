import i18n from 'i18next';
import Backend from 'i18next-http-backend';
import resourcesToBackend from 'i18next-resources-to-backend';
import { initReactI18next } from 'react-i18next';

i18n
  .use(Backend)
  .use(
    resourcesToBackend(
      async (lng: string, ns: string) => await import(`../src/locales/${lng}/${ns}.json`)
    )
  )
  .use(initReactI18next)
  .init({
    partialBundledLanguages: true,
    fallbackLng: 'en',
    debug: true,
    supportedLngs: ['en', 'uz', 'ru'],
    detection: {
      order: ['cookie', 'querystring', 'htmlTag', 'localStorage', 'path', 'subdomain']
    },
    resources: {},
    ns: ['translation', 'common'], // 'common' nom maydonini qo'shish
    defaultNS: 'translation',
    saveMissing: false,
    react: {
      useSuspense: false
    }
  });

export default i18n;
