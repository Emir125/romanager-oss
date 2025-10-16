/**
 * Article data model
 * Represents a single news article from RSS feed
 */
export interface Article {
  title: string;
  summary: string;
  link: string;
  image?: string | null;
  source: string;
  publishedAt: Date;
}

/**
 * Theme mode options
 */
export type ThemeMode = 'system' | 'light' | 'dark';

/**
 * Supported locales
 */
export type SupportedLocale = 'tr' | 'en' | 'es' | 'fr' | 'pt' | 'ru' | 'zh' | 'ar' | 'hi';

/**
 * Feed tab types
 */
export type FeedTab = 'all' | 'local' | 'global';

/**
 * RSS Feed Source configuration
 */
export interface FeedSource {
  name: string;
  url: string;
  locale: SupportedLocale;
  isLocal: boolean;
}

/**
 * Category keywords for smart filtering
 */
export interface CategoryKeywords {
  economy: string[];
  sports: string[];
  tech: string[];
  politics: string[];
  health: string[];
  entertainment: string[];
}

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
  ARTICLES_LATEST: 'articles_latest',
  LAST_FETCH_TIME: 'last_fetch_time',
  THEME_MODE: 'theme_mode',
  LOCALE: 'locale',
  CUSTOM_FEEDS: 'custom_feeds',
} as const;

/**
 * Time constants
 */
export const TIME_CONSTANTS = {
  REFRESH_INTERVAL: 8 * 60 * 60 * 1000, // 8 hours in milliseconds
  DEBOUNCE_DELAY: 300, // 300ms for search input
} as const;
