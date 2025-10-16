import { formatDistanceToNow, format } from 'date-fns';
import { tr, enUS, es, fr, ptBR, ru, zhCN, arSA, hi } from 'date-fns/locale';

/**
 * Get date-fns locale from language code
 */
export function getDateLocale(locale: string) {
  const localeMap: Record<string, Locale> = {
    tr,
    en: enUS,
    es,
    fr,
    pt: ptBR,
    ru,
    zh: zhCN,
    ar: arSA,
    hi,
  };
  return localeMap[locale] || enUS;
}

/**
 * Format relative time (e.g., "2h ago", "5m ago")
 */
export function relativeTime(date: Date, locale: string = 'en'): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diff / 60000);
  const diffHours = Math.floor(diff / 3600000);
  const diffDays = Math.floor(diff / 86400000);
  
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  } else if (diffHours < 24) {
    return `${diffHours}h ago`;
  } else if (diffDays < 7) {
    return `${diffDays}d ago`;
  } else {
    const dateLocale = getDateLocale(locale);
    return format(date, 'MMM d, yyyy', { locale: dateLocale });
  }
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Category keywords for smart search
 */
export const CATEGORY_KEYWORDS = {
  economy: ['economy', 'ekonomi', 'finance', 'finans', 'market', 'piyasa', 'business', 'iş'],
  sports: ['football', 'soccer', 'basketball', 'spor', 'sport', 'tennis', 'futbol'],
  tech: ['technology', 'tech', 'teknoloji', 'space', 'spacex', 'apple', 'google', 'ai', 'yapay zeka'],
  politics: ['politics', 'politika', 'election', 'seçim', 'government', 'hükümet'],
  health: ['health', 'sağlık', 'medical', 'tıp', 'covid', 'vaccine', 'aşı'],
  entertainment: ['entertainment', 'eğlence', 'movie', 'film', 'music', 'müzik', 'celebrity'],
};

/**
 * Detect category from text
 */
export function detectCategory(text: string): string | null {
  const lowerText = text.toLowerCase();
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      return category;
    }
  }
  
  return null;
}

/**
 * Get system locale
 */
export function getSystemLocale(): string {
  if (typeof window === 'undefined') return 'en';
  
  const browserLocale = navigator.language.split('-')[0];
  const supportedLocales = ['tr', 'en', 'es', 'fr', 'pt', 'ru', 'zh', 'ar', 'hi'];
  
  return supportedLocales.includes(browserLocale) ? browserLocale : 'en';
}

/**
 * Detect system theme preference
 */
export function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
