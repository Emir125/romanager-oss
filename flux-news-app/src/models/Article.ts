/**
 * Article model representing a news article from RSS feeds
 * Contains all necessary information for display and processing
 */
export interface Article {
  title: string;
  summary: string;
  link: string;
  image?: string | null;
  source: string;
  publishedAt: Date;
  category?: string;
}

/**
 * RSS Feed source configuration
 */
export interface FeedSource {
  name: string;
  url: string;
  category?: string;
  language: string;
}

/**
 * App theme modes
 */
export type ThemeMode = 'system' | 'light' | 'dark';

/**
 * Supported languages with their locale codes
 */
export type SupportedLanguage = 'tr' | 'en' | 'es' | 'fr' | 'pt' | 'ru' | 'zh' | 'ar' | 'hi';

/**
 * App state interface
 */
export interface AppState {
  articles: Article[];
  isLoading: boolean;
  themeMode: ThemeMode;
  locale: SupportedLanguage;
  lastFetchTime: Date | null;
  searchQuery: string;
  activeTab: 'all' | 'local' | 'global';
  isOffline: boolean;
  error: string | null;
}

/**
 * Search and filter options
 */
export interface SearchOptions {
  query: string;
  category?: string;
  sortBy: 'publishedAt' | 'relevance';
}

/**
 * Cache data structure
 */
export interface CacheData {
  articles: Article[];
  lastFetchTime: string; // ISO string
  version: string;
}