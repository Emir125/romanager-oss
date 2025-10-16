import { Article, AppState, ThemeMode, SupportedLanguage, CacheData } from '../models/Article';
import RssService from '../services/simpleRssService';
import { getFeedSourcesForLanguage, getLocalFeedSources, getGlobalFeedSources, getAllFeedSources, getCategoryForQuery } from '../utils/feedSources';

/**
 * Global application state management
 * Handles articles, loading states, theme, and caching
 */
class AppStateManager {
  private state: AppState;
  private listeners: Array<(state: AppState) => void> = [];
  private readonly CACHE_KEY = 'flux_articles_cache';
  private readonly LAST_FETCH_KEY = 'flux_last_fetch';

  constructor() {
    this.state = {
      articles: [],
      isLoading: false,
      themeMode: 'system',
      locale: this.detectSystemLanguage(),
      lastFetchTime: null,
      searchQuery: '',
      activeTab: 'all',
      isOffline: !navigator.onLine,
      error: null,
    };

    this.initializeState();
    this.setupEventListeners();
  }

  /**
   * Get current state
   */
  getState(): AppState {
    return { ...this.state };
  }

  /**
   * Subscribe to state changes
   */
  subscribe(listener: (state: AppState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Notify all listeners of state changes
   */
  private notify(): void {
    this.listeners.forEach(listener => listener(this.getState()));
  }

  /**
   * Update state and notify listeners
   */
  private setState(updates: Partial<AppState>): void {
    this.state = { ...this.state, ...updates };
    this.notify();
  }

  /**
   * Initialize state from cache and system settings
   */
  private async initializeState(): Promise<void> {
    try {
      // Load cached data
      const cachedData = this.loadFromCache();
      if (cachedData) {
        this.setState({
          articles: cachedData.articles,
          lastFetchTime: new Date(cachedData.lastFetchTime),
        });
      }

      // Check if we need to fetch new data
      if (!RssService.isCacheValid(this.state.lastFetchTime) || this.state.articles.length === 0) {
        await this.fetchNews();
      }
    } catch (error) {
      console.error('Error initializing state:', error);
      this.setState({ error: 'Failed to load news articles' });
    }
  }

  /**
   * Setup event listeners for offline/online detection
   */
  private setupEventListeners(): void {
    window.addEventListener('online', () => {
      this.setState({ isOffline: false });
      // Try to fetch fresh data when coming back online
      if (!RssService.isCacheValid(this.state.lastFetchTime)) {
        this.fetchNews();
      }
    });

    window.addEventListener('offline', () => {
      this.setState({ isOffline: true });
    });
  }

  /**
   * Detect system language
   */
  private detectSystemLanguage(): SupportedLanguage {
    const browserLang = navigator.language.split('-')[0] as SupportedLanguage;
    const supportedLanguages: SupportedLanguage[] = ['tr', 'en', 'es', 'fr', 'pt', 'ru', 'zh', 'ar', 'hi'];
    return supportedLanguages.includes(browserLang) ? browserLang : 'en';
  }

  /**
   * Fetch news articles from RSS feeds
   */
  async fetchNews(): Promise<void> {
    if (this.state.isLoading) return;

    this.setState({ isLoading: true, error: null });

    try {
      let sources;
      switch (this.state.activeTab) {
        case 'local':
          sources = getLocalFeedSources(this.state.locale);
          break;
        case 'global':
          sources = getGlobalFeedSources();
          break;
        case 'all':
        default:
          sources = getAllFeedSources();
          break;
      }

      const articles = await RssService.fetchAllFeeds(sources);
      
      this.setState({
        articles,
        lastFetchTime: new Date(),
        isLoading: false,
      });

      // Save to cache
      this.saveToCache(articles);
    } catch (error) {
      console.error('Error fetching news:', error);
      this.setState({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch news',
      });
    }
  }

  /**
   * Set search query and filter articles
   */
  setSearchQuery(query: string): void {
    this.setState({ searchQuery: query });
  }

  /**
   * Get filtered articles based on search query
   */
  getFilteredArticles(): Article[] {
    if (!this.state.searchQuery.trim()) {
      return this.state.articles;
    }

    const query = this.state.searchQuery.toLowerCase().trim();
    const category = getCategoryForQuery(query);

    let filtered = this.state.articles.filter(article =>
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query)
    );

    // If category is detected, prioritize articles from that category
    if (category) {
      filtered.sort((a, b) => {
        const aInCategory = a.category === category;
        const bInCategory = b.category === category;
        
        if (aInCategory && !bInCategory) return -1;
        if (!aInCategory && bInCategory) return 1;
        return 0;
      });
    }

    return filtered;
  }

  /**
   * Set active tab
   */
  setActiveTab(tab: 'all' | 'local' | 'global'): void {
    this.setState({ activeTab: tab });
    // Fetch new data for the selected tab
    this.fetchNews();
  }

  /**
   * Set theme mode
   */
  setThemeMode(themeMode: ThemeMode): void {
    this.setState({ themeMode });
    this.saveThemePreference(themeMode);
  }

  /**
   * Set locale
   */
  setLocale(locale: SupportedLanguage): void {
    this.setState({ locale });
    this.saveLocalePreference(locale);
    // Fetch news for the new locale
    this.fetchNews();
  }

  /**
   * Refresh articles (pull-to-refresh)
   */
  async refresh(): Promise<void> {
    await this.fetchNews();
  }

  /**
   * Load data from cache
   */
  private loadFromCache(): CacheData | null {
    try {
      const cached = localStorage.getItem(this.CACHE_KEY);
      const lastFetch = localStorage.getItem(this.LAST_FETCH_KEY);
      
      if (cached && lastFetch) {
        const data = JSON.parse(cached);
        return {
          articles: data.articles.map((article: any) => ({
            ...article,
            publishedAt: new Date(article.publishedAt),
          })),
          lastFetchTime: lastFetch,
          version: data.version || '1.0',
        };
      }
    } catch (error) {
      console.error('Error loading from cache:', error);
    }
    
    return null;
  }

  /**
   * Save data to cache
   */
  private saveToCache(articles: Article[]): void {
    try {
      const cacheData: CacheData = {
        articles,
        lastFetchTime: new Date().toISOString(),
        version: '1.0',
      };
      
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cacheData));
      localStorage.setItem(this.LAST_FETCH_KEY, new Date().toISOString());
    } catch (error) {
      console.error('Error saving to cache:', error);
    }
  }

  /**
   * Save theme preference
   */
  private saveThemePreference(themeMode: ThemeMode): void {
    try {
      localStorage.setItem('flux_theme_mode', themeMode);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  }

  /**
   * Save locale preference
   */
  private saveLocalePreference(locale: SupportedLanguage): void {
    try {
      localStorage.setItem('flux_locale', locale);
    } catch (error) {
      console.error('Error saving locale preference:', error);
    }
  }

  /**
   * Load saved preferences
   */
  loadPreferences(): void {
    try {
      const savedTheme = localStorage.getItem('flux_theme_mode') as ThemeMode;
      const savedLocale = localStorage.getItem('flux_locale') as SupportedLanguage;
      
      if (savedTheme) {
        this.setState({ themeMode: savedTheme });
      }
      
      if (savedLocale) {
        this.setState({ locale: savedLocale });
      }
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  }
}

export default new AppStateManager();