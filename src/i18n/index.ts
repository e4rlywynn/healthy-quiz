import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';
import es from './locales/es.json';
import de from './locales/de.json';
import fr from './locales/fr.json';
import pt from './locales/pt.json';

const resources = {
  en: { translation: en },
  ru: { translation: ru },
  es: { translation: es },
  de: { translation: de },
  fr: { translation: fr },
  pt: { translation: pt }
};

// Detect browser language and map to supported locales
const detectLanguage = (): string => {
  // Check if user has previously selected a language
  const storedLanguage = localStorage.getItem('language');
  if (storedLanguage && resources[storedLanguage as keyof typeof resources]) {
    return storedLanguage;
  }

  // Get browser language
  const browserLang = navigator.language || (navigator as any).userLanguage || 'en';
  const langCode = browserLang.split('-')[0].toLowerCase();

  // Map to supported languages
  const languageMap: Record<string, string> = {
    // Russian-speaking countries
    ru: 'ru', uk: 'ru', be: 'ru', kk: 'ru', uz: 'ru', ky: 'ru', tg: 'ru', az: 'ru',
    // Spanish-speaking countries
    es: 'es',
    // German-speaking countries
    de: 'de',
    // French-speaking countries
    fr: 'fr',
    // Portuguese-speaking countries
    pt: 'pt',
    // English default
    en: 'en'
  };

  return languageMap[langCode] || 'en';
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
