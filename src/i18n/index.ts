import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';

const resources = {
  en: { translation: en },
  ru: { translation: ru }
};

// Detect browser language and map to supported locales
const detectLanguage = (): string => {
  // Check if user has previously selected a language
  const storedLanguage = localStorage.getItem('language');
  if (storedLanguage) {
    return storedLanguage;
  }

  // Get browser language
  const browserLang = navigator.language || (navigator as any).userLanguage || 'en';
  const langCode = browserLang.split('-')[0].toLowerCase();

  // Map to supported languages (Russian-speaking countries)
  const russianLocales = ['ru', 'uk', 'be', 'kk', 'uz', 'ky', 'tg', 'az'];
  
  if (russianLocales.includes(langCode)) {
    return 'ru';
  }

  return 'en';
};

const detectedLanguage = detectLanguage();

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: detectedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
