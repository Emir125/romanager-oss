import { create } from 'zustand';
import { Article, ThemeMode, SupportedLocale, FeedTab } from '@/types';
import { fetchAllFeeds } from '@/services/rssService';
import { LocalStorage } from '@/utils/storage';
import { getFeedUrls } from '@/utils/feedSources';
import { getSystemLocale, getSystemTheme } from '@/utils/helpers';

interface AppState {
  // Articles
  articles: Article[];
  filteredArticles: Article[];
  isLoading: boolean;
  error: string | null;
  
  // UI State
  locale: SupportedLocale;
  themeMode: ThemeMode;
  currentTheme: 'light' | 'dark';
  currentTab: FeedTab;
  searchQuery: string;
  
  // Metadata
  lastFetchTime: Date | null;
  isOffline: boolean;
  
  // Actions
  setLocale: (locale: SupportedLocale) => void;
  setThemeMode: (mode: ThemeMode) => void;
  setCurrentTab: (tab: FeedTab) => void;
  setSearchQuery: (query: string) => void;
  fetchNews: (forceRefresh?: boolean) => Promise<void>;
  refreshNews: () => Promise<void>;
  filterArticles: () => void;
  initializeApp: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  articles: [],
  filteredArticles: [],
  isLoading: false,
  error: null,
  locale: 'en' as SupportedLocale,
  themeMode: 'system',
  currentTheme: 'light',
  currentTab: 'all',
  searchQuery: '',
  lastFetchTime: null,
  isOffline: false,

  /**
   * Set application locale
   */
  setLocale: (locale: SupportedLocale) => {
    set({ locale });
    LocalStorage.saveLocale(locale);
    // Re-fetch news with new locale
    get().fetchNews(true);
  },

  /**
   * Set theme mode
   */
  setThemeMode: (mode: ThemeMode) => {
    let actualTheme: 'light' | 'dark' = 'light';
    
    if (mode === 'system') {
      actualTheme = getSystemTheme();
    } else {
      actualTheme = mode;
    }
    
    set({ themeMode: mode, currentTheme: actualTheme });
    LocalStorage.saveThemeMode(mode);
    
    // Update document class for Tailwind dark mode
    if (typeof document !== 'undefined') {
      if (actualTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  },

  /**
   * Set current feed tab
   */
  setCurrentTab: (tab: FeedTab) => {
    set({ currentTab: tab });
    // Re-fetch with the new tab filter
    get().fetchNews(true);
  },

  /**
   * Set search query
   */
  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
    get().filterArticles();
  },

  /**
   * Fetch news from RSS feeds
   */
  fetchNews: async (forceRefresh: boolean = false) => {
    const { locale, lastFetchTime, articles } = get();
    
    // Check if we need to fetch
    const isCacheFresh = LocalStorage.isCacheFresh();
    if (!forceRefresh && isCacheFresh && articles.length > 0) {
      console.log('Using cached articles');
      return;
    }
    
    set({ isLoading: true, error: null });
    
    try {
      // Determine which feeds to fetch based on current tab
      const feedType = get().currentTab === 'local' ? 'local' : 
                      get().currentTab === 'global' ? 'global' : 'all';
      const urls = getFeedUrls(locale, feedType);
      
      // Fetch articles
      const fetchedArticles = await fetchAllFeeds(urls, locale);
      
      // Save to cache
      LocalStorage.saveArticles(fetchedArticles);
      const now = new Date();
      LocalStorage.saveLastFetchTime(now);
      
      set({ 
        articles: fetchedArticles, 
        lastFetchTime: now,
        isLoading: false,
        isOffline: false,
      });
      
      // Filter articles based on current state
      get().filterArticles();
    } catch (error) {
      console.error('Failed to fetch news:', error);
      
      // Try to load from cache
      const cachedArticles = LocalStorage.getArticles();
      if (cachedArticles && cachedArticles.length > 0) {
        set({ 
          articles: cachedArticles, 
          isLoading: false,
          isOffline: true,
          error: 'Using offline data',
        });
        get().filterArticles();
      } else {
        set({ 
          isLoading: false, 
          error: 'Failed to fetch news. Please check your connection.',
          isOffline: true,
        });
      }
    }
  },

  /**
   * Refresh news (force fetch)
   */
  refreshNews: async () => {
    await get().fetchNews(true);
  },

  /**
   * Filter articles based on tab, search query, and category
   */
  filterArticles: () => {
    const { articles, currentTab, searchQuery } = get();
    let filtered = [...articles];
    
    // Filter by tab - this is now handled in fetchNews
    // keeping this for backwards compatibility
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(article => 
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query)
      );
      
      // Category-based prioritization
      const categoryKeywordMap: Record<string, string[]> = {
        economy: ['economy', 'ekonomi', 'finance', 'finans'],
        sports: ['football', 'soccer', 'basketball', 'spor'],
        tech: ['technology', 'tech', 'teknoloji', 'space', 'spacex'],
      };
      
      let detectedCategory: string | null = null;
      for (const [category, keywords] of Object.entries(categoryKeywordMap)) {
        if (keywords.some(keyword => query.includes(keyword))) {
          detectedCategory = category;
          break;
        }
      }
      
      // Prioritize articles from detected category
      if (detectedCategory) {
        const categoryKeywords = categoryKeywordMap[detectedCategory];
        filtered.sort((a, b) => {
          const aMatches = categoryKeywords.some(kw => 
            a.title.toLowerCase().includes(kw) || a.summary.toLowerCase().includes(kw)
          );
          const bMatches = categoryKeywords.some(kw => 
            b.title.toLowerCase().includes(kw) || b.summary.toLowerCase().includes(kw)
          );
          
          if (aMatches && !bMatches) return -1;
          if (!aMatches && bMatches) return 1;
          return 0;
        });
      }
    }
    
    set({ filteredArticles: filtered });
  },

  /**
   * Initialize app on mount
   */
  initializeApp: () => {
    // Load saved locale or detect system locale
    const savedLocale = LocalStorage.getLocale() as SupportedLocale;
    const locale = savedLocale || (getSystemLocale() as SupportedLocale);
    
    // Load saved theme or use system
    const savedTheme = LocalStorage.getThemeMode() as ThemeMode;
    const themeMode = savedTheme || 'system';
    
    // Load cached articles
    const cachedArticles = LocalStorage.getArticles();
    const lastFetch = LocalStorage.getLastFetchTime();
    
    set({ 
      locale,
      themeMode,
      articles: cachedArticles || [],
      filteredArticles: cachedArticles || [],
      lastFetchTime: lastFetch,
    });
    
    // Apply theme
    get().setThemeMode(themeMode);
    
    // Filter articles
    get().filterArticles();
    
    // Fetch news if cache is stale
    if (!LocalStorage.isCacheFresh()) {
      get().fetchNews(true);
    }
  },
}));
