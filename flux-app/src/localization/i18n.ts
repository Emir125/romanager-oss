import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

// Import translation files
import en from './en.json';
import tr from './tr.json';
import es from './es.json';

/**
 * i18n configuration for the Flux app
 * Supports multiple languages with fallback to English
 */

const resources = {
  en: { translation: en },
  tr: { translation: tr },
  es: { translation: es },
  // Add more languages as needed
  fr: { translation: en }, // Fallback to English for now
  pt: { translation: en }, // Fallback to English for now
  ru: { translation: en }, // Fallback to English for now
  zh: { translation: en }, // Fallback to English for now
  ar: { translation: en }, // Fallback to English for now
  hi: { translation: en }, // Fallback to English for now
};

/**
 * Get device locale, fallback to 'en' if not supported
 */
const getDeviceLocale = (): string => {
  const deviceLocale = Localization.locale.split('-')[0]; // Get language code only
  return Object.keys(resources).includes(deviceLocale) ? deviceLocale : 'en';
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDeviceLocale(),
    fallbackLng: 'en',
    
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    
    // React i18next options
    react: {
      useSuspense: false,
    },
    
    // Debug mode for development
    debug: __DEV__,
  });

export default i18n;

/**
 * Supported languages list
 */
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
];

/**
 * Change app language
 */
export const changeLanguage = (languageCode: string) => {
  i18n.changeLanguage(languageCode);
};