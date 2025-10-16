import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { Article, AppState, ThemeMode } from '../models/Article';
import { RssService } from '../services/rssService';
import { getFeedSources } from '../utils/feedSources';

/**
 * Action types for state management
 */
type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ARTICLES'; payload: Article[] }
  | { type: 'SET_THEME'; payload: ThemeMode }
  | { type: 'SET_LOCALE'; payload: string }
  | { type: 'SET_LAST_FETCH_TIME'; payload: Date }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SELECTED_TAB'; payload: 'all' | 'local' | 'global' }
  | { type: 'CLEAR_SEARCH' };

/**
 * Initial app state
 */
const initialState: AppState = {
  articles: [],
  isLoading: false,
  themeMode: ThemeMode.SYSTEM,
  locale: Localization.locale.split('-')[0] || 'en',
  lastFetchTime: null,
  searchQuery: '',
  selectedTab: 'all'
};

/**
 * App state reducer
 */
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ARTICLES':
      return { ...state, articles: action.payload };
    
    case 'SET_THEME':
      return { ...state, themeMode: action.payload };
    
    case 'SET_LOCALE':
      return { ...state, locale: action.payload };
    
    case 'SET_LAST_FETCH_TIME':
      return { ...state, lastFetchTime: action.payload };
    
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    
    case 'SET_SELECTED_TAB':
      return { ...state, selectedTab: action.payload };
    
    case 'CLEAR_SEARCH':
      return { ...state, searchQuery: '' };
    
    default:
      return state;
  }
};

/**
 * App context interface
 */
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  fetchNews: () => Promise<void>;
  refreshNews: () => Promise<void>;
  filteredArticles: Article[];
  isOffline: boolean;
}

/**
 * App context
 */
const AppContext = createContext<AppContextType | undefined>(undefined);

/**
 * Storage keys for caching
 */
const STORAGE_KEYS = {
  ARTICLES: 'articles_latest',
  LAST_FETCH_TIME: 'last_fetch_time',
  THEME: 'theme_mode',
  LOCALE: 'user_locale'
};

/**
 * Cache duration (8 hours)
 */
const CACHE_DURATION = 8 * 60 * 60 * 1000;

/**
 * App context provider component
 */
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [isOffline, setIsOffline] = React.useState(false);

  /**
   * Load cached data on app start
   */
  useEffect(() => {
    loadCachedData();
  }, []);

  /**
   * Auto-fetch news if cache is stale
   */
  useEffect(() => {
    if (state.lastFetchTime) {
      const timeSinceLastFetch = Date.now() - state.lastFetchTime.getTime();
      if (timeSinceLastFetch >= CACHE_DURATION) {
        fetchNews();
      }
    } else {
      fetchNews();
    }
  }, [state.lastFetchTime]);

  /**
   * Load cached data from AsyncStorage
   */
  const loadCachedData = async () => {
    try {
      const [articlesJson, lastFetchTimeJson, themeJson, localeJson] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.ARTICLES),
        AsyncStorage.getItem(STORAGE_KEYS.LAST_FETCH_TIME),
        AsyncStorage.getItem(STORAGE_KEYS.THEME),
        AsyncStorage.getItem(STORAGE_KEYS.LOCALE)
      ]);

      // Load articles
      if (articlesJson) {
        const articles: Article[] = JSON.parse(articlesJson).map((article: any) => ({
          ...article,
          publishedAt: new Date(article.publishedAt)
        }));
        dispatch({ type: 'SET_ARTICLES', payload: articles });
      }

      // Load last fetch time
      if (lastFetchTimeJson) {
        const lastFetchTime = new Date(JSON.parse(lastFetchTimeJson));
        dispatch({ type: 'SET_LAST_FETCH_TIME', payload: lastFetchTime });
      }

      // Load theme
      if (themeJson) {
        const theme = JSON.parse(themeJson) as ThemeMode;
        dispatch({ type: 'SET_THEME', payload: theme });
      }

      // Load locale
      if (localeJson) {
        const locale = JSON.parse(localeJson);
        dispatch({ type: 'SET_LOCALE', payload: locale });
      }
    } catch (error) {
      console.error('Error loading cached data:', error);
    }
  };

  /**
   * Save data to AsyncStorage
   */
  const saveToCache = async (articles: Article[], lastFetchTime: Date) => {
    try {
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles)),
        AsyncStorage.setItem(STORAGE_KEYS.LAST_FETCH_TIME, JSON.stringify(lastFetchTime))
      ]);
    } catch (error) {
      console.error('Error saving to cache:', error);
    }
  };

  /**
   * Fetch news from RSS feeds
   */
  const fetchNews = async () => {
    if (state.isLoading) return;

    dispatch({ type: 'SET_LOADING', payload: true });
    setIsOffline(false);

    try {
      const feedSources = getFeedSources(state.locale, state.selectedTab);
      const articles = await RssService.fetchAllFeeds(feedSources);
      const now = new Date();

      dispatch({ type: 'SET_ARTICLES', payload: articles });
      dispatch({ type: 'SET_LAST_FETCH_TIME', payload: now });

      await saveToCache(articles, now);
    } catch (error) {
      console.error('Error fetching news:', error);
      setIsOffline(true);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  /**
   * Refresh news (manual refresh)
   */
  const refreshNews = async () => {
    await fetchNews();
  };

  /**
   * Filter articles based on search query with enhanced filtering
   */
  const filteredArticles = React.useMemo(() => {
    const { filterArticles } = require('../utils/searchUtils');
    return filterArticles(state.articles, state.searchQuery);
  }, [state.articles, state.searchQuery]);

  /**
   * Save theme preference
   */
  const saveTheme = async (theme: ThemeMode) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  /**
   * Save locale preference
   */
  const saveLocale = async (locale: string) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LOCALE, JSON.stringify(locale));
    } catch (error) {
      console.error('Error saving locale:', error);
    }
  };

  // Save theme when it changes
  useEffect(() => {
    saveTheme(state.themeMode);
  }, [state.themeMode]);

  // Save locale when it changes
  useEffect(() => {
    saveLocale(state.locale);
  }, [state.locale]);

  const contextValue: AppContextType = {
    state,
    dispatch,
    fetchNews,
    refreshNews,
    filteredArticles,
    isOffline
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

/**
 * Custom hook to use app context
 */
export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};