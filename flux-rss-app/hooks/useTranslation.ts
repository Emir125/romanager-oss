import { useStore } from '@/store/useStore';
import en from '@/locales/en.json';
import tr from '@/locales/tr.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import pt from '@/locales/pt.json';
import ru from '@/locales/ru.json';
import zh from '@/locales/zh.json';
import ar from '@/locales/ar.json';
import hi from '@/locales/hi.json';

const translations = { en, tr, es, fr, pt, ru, zh, ar, hi };

type TranslationKey = string;

export function useTranslation() {
  const locale = useStore(state => state.locale);
  
  const t = (key: TranslationKey): string => {
    const keys = key.split('.');
    let value: any = translations[locale] || translations.en;
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };
  
  return { t, locale };
}
