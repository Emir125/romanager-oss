import { Article, STORAGE_KEYS } from '@/types';

/**
 * Local storage utility for caching articles and app state
 */
export class LocalStorage {
  /**
   * Save articles to local storage
   */
  static saveArticles(articles: Article[]): void {
    try {
      const serialized = JSON.stringify(articles);
      localStorage.setItem(STORAGE_KEYS.ARTICLES_LATEST, serialized);
    } catch (error) {
      console.error('Error saving articles to localStorage:', error);
    }
  }

  /**
   * Get articles from local storage
   */
  static getArticles(): Article[] | null {
    try {
      const serialized = localStorage.getItem(STORAGE_KEYS.ARTICLES_LATEST);
      if (!serialized) return null;
      
      const parsed = JSON.parse(serialized);
      // Convert date strings back to Date objects
      return parsed.map((article: any) => ({
        ...article,
        publishedAt: new Date(article.publishedAt),
      }));
    } catch (error) {
      console.error('Error reading articles from localStorage:', error);
      return null;
    }
  }

  /**
   * Save last fetch time
   */
  static saveLastFetchTime(time: Date): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_FETCH_TIME, time.toISOString());
    } catch (error) {
      console.error('Error saving last fetch time:', error);
    }
  }

  /**
   * Get last fetch time
   */
  static getLastFetchTime(): Date | null {
    try {
      const timeString = localStorage.getItem(STORAGE_KEYS.LAST_FETCH_TIME);
      return timeString ? new Date(timeString) : null;
    } catch (error) {
      console.error('Error reading last fetch time:', error);
      return null;
    }
  }

  /**
   * Save theme mode
   */
  static saveThemeMode(mode: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
    } catch (error) {
      console.error('Error saving theme mode:', error);
    }
  }

  /**
   * Get theme mode
   */
  static getThemeMode(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME_MODE);
    } catch (error) {
      console.error('Error reading theme mode:', error);
      return null;
    }
  }

  /**
   * Save locale
   */
  static saveLocale(locale: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LOCALE, locale);
    } catch (error) {
      console.error('Error saving locale:', error);
    }
  }

  /**
   * Get locale
   */
  static getLocale(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.LOCALE);
    } catch (error) {
      console.error('Error reading locale:', error);
      return null;
    }
  }

  /**
   * Check if cache is fresh (less than 8 hours old)
   */
  static isCacheFresh(): boolean {
    const lastFetch = this.getLastFetchTime();
    if (!lastFetch) return false;
    
    const now = new Date();
    const diff = now.getTime() - lastFetch.getTime();
    const eightHours = 8 * 60 * 60 * 1000;
    
    return diff < eightHours;
  }

  /**
   * Clear all cached data
   */
  static clearCache(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.ARTICLES_LATEST);
      localStorage.removeItem(STORAGE_KEYS.LAST_FETCH_TIME);
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  }
}
