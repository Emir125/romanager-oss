/**
 * Article model representing a news article from RSS feeds
 * Contains all necessary information for displaying news items
 */
export interface Article {
  /** Article title */
  title: string;
  
  /** Article summary/description (HTML stripped, truncated) */
  summary: string;
  
  /** Original article URL */
  link: string;
  
  /** Article image URL (optional) */
  image?: string | null;
  
  /** News source name */
  source: string;
  
  /** Publication date */
  publishedAt: Date;
}

/**
 * RSS feed configuration for different locales
 */
export interface FeedSource {
  /** Feed display name */
  name: string;
  
  /** RSS feed URL */
  url: string;
  
  /** Feed category (news, sports, tech, etc.) */
  category?: string;
  
  /** Feed language/locale */
  locale: string;
}

/**
 * Theme configuration
 */
export enum ThemeMode {
  SYSTEM = 'system',
  LIGHT = 'light',
  DARK = 'dark'
}

/**
 * App state interface
 */
export interface AppState {
  articles: Article[];
  isLoading: boolean;
  themeMode: ThemeMode;
  locale: string;
  lastFetchTime: Date | null;
  searchQuery: string;
  selectedTab: 'all' | 'local' | 'global';
}