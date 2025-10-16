import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Article } from './types';
import { FEED_SOURCES, getDefaultLocale } from './feed_sources';
import { fetchAllFeeds as fetchAll, relativeTime as relTime } from './rss_service';

export type Tab = 'all' | 'local' | 'global';

function supportsOnline(): boolean { return typeof navigator !== 'undefined' && 'onLine' in navigator; }

function getCache<T>(key: string): T | null{
  try{
    const v = localStorage.getItem(key);
    if (!v) return null;
    return JSON.parse(v) as T;
  }catch{ return null; }
}
function setCache<T>(key: string, value: T){
  try{ localStorage.setItem(key, JSON.stringify(value)); }catch{}
}

export type AppState = {
  articles: Article[];
  filteredArticles: Article[];
  isLoading: boolean;
  isOffline: boolean;
  activeTab: Tab;
  setActiveTab: (t: Tab) => void;
  query: string;
  setQuery: (q: string) => void;
  fetchNews: (opts?: { force?: boolean }) => Promise<void>;
  lastFetchTime: string | null;
  relativeTime: (iso: string) => string;
  splashVisible: boolean;
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }){
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setLoading] = useState(false);
  const [isOffline, setOffline] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [query, setQueryState] = useState('');
  const [lastFetchTime, setLastFetchTime] = useState<string | null>(localStorage.getItem('last_fetch_time'));
  const [locale, setLocale] = useState<string>(getDefaultLocale());
  const [splashVisible, setSplashVisible] = useState(true);

  const setQuery = (q: string) => {
    setQueryState(q);
    localStorage.setItem('search_query', q);
  };

  useEffect(() => {
    const storedQ = localStorage.getItem('search_query');
    if (storedQ) setQueryState(storedQ);
    const timer = setTimeout(() => setSplashVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const urls = useMemo(() => FEED_SOURCES[locale]?.urls ?? FEED_SOURCES['en'].urls, [locale]);

  const fetchNews = async (opts?: { force?: boolean }) => {
    const now = Date.now();
    const last = lastFetchTime ? new Date(lastFetchTime).getTime() : 0;
    const shouldUseCache = !opts?.force && last && (now - last) < 8 * 60 * 60 * 1000;

    if (supportsOnline() && !navigator.onLine){
      setOffline(true);
    } else {
      setOffline(false);
    }

    const cached = getCache<Article[]>('articles_latest');
    if (shouldUseCache && cached){
      setArticles(cached);
      return;
    }

    setLoading(true);
    try{
      const items = await fetchAll(urls);
      setArticles(items);
      setCache('articles_latest', items);
      const iso = new Date().toISOString();
      setLastFetchTime(iso);
      localStorage.setItem('last_fetch_time', iso);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNews(); /* auto on mount */ }, [locale]);

  const debouncedQuery = useDebounced(query, 250);

  const filteredArticles = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const base = articles.filter((a) => {
      if (activeTab === 'local' && a.scope === 'global') return false;
      if (activeTab === 'global' && a.scope === 'local') return false;
      return true;
    });
    if (!q) return base;

    const economy = ['economy','finance','ekonomi'];
    const sports = ['football','soccer','basketball','spor'];
    const tech = ['technology','tech','space','spacex'];
    const cat = economy.some(k => q.includes(k)) ? 'economy' : sports.some(k => q.includes(k)) ? 'sports' : tech.some(k => q.includes(k)) ? 'tech' : null;

    const filtered = base.filter((a) => (
      a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)
    ));

    if (!cat) return filtered;

    const score = (a: Article) => {
      const s = `${a.title} ${a.summary}`.toLowerCase();
      if (cat === 'economy' && /economy|finance|ekonomi/.test(s)) return 1;
      if (cat === 'sports' && /football|soccer|basketball|spor/.test(s)) return 1;
      if (cat === 'tech' && /technology|tech|space|spacex/.test(s)) return 1;
      return 0;
    };

    return [...filtered].sort((a,b) => score(b) - score(a));
  }, [articles, debouncedQuery, activeTab]);

  const ctx: AppState = {
    articles,
    filteredArticles,
    isLoading,
    isOffline,
    activeTab,
    setActiveTab,
    query,
    setQuery,
    fetchNews,
    lastFetchTime,
    relativeTime: relTime,
    splashVisible,
  };

  return <Ctx.Provider value={ctx}>{children}</Ctx.Provider>;
}

export function useAppState(){
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used within AppStateProvider');
  return v;
}

function useDebounced<T>(value: T, delay: number): T{
  const [debounced, setDebounced] = useState(value);
  const t = useRef<number | null>(null);
  useEffect(() => {
    if (t.current) window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setDebounced(value), delay);
    return () => { if (t.current) window.clearTimeout(t.current); };
  }, [value, delay]);
  return debounced;
}
