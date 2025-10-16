import React, { useEffect, useMemo, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArticleCard } from './components/ArticleCard';
import { ShimmerCard } from './components/ShimmerCard';
import { ErrorRetry } from './components/ErrorRetry';
import { ArticleDetail } from './components/ArticleDetail';
import { useAppState, AppStateProvider } from '../val/state';
import { i18n, languages, t } from '../val/i18n';

function HomeScreen() {
  const {
    articles,
    filteredArticles,
    isLoading,
    isOffline,
    activeTab,
    setActiveTab,
    query,
    setQuery,
    fetchNews,
    relativeTime,
  } = useAppState();

  const [searchOpen, setSearchOpen] = useState(false);

  const onRefresh = async () => {
    await fetchNews({ force: true });
  };

  const showArticles = filteredArticles;

  return (
    <div>
      <div className="appbar" role="banner" aria-label="App bar">
        <div className="title">Flux</div>
        <button className="search" aria-label={t('home.searchAria')} onClick={() => setSearchOpen((v) => !v)}>
          🔍
        </button>
      </div>

      {searchOpen ? (
        <div className="searchbar">
          <input
            aria-label={t('home.searchPlaceholder')}
            placeholder={t('home.searchPlaceholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      ) : null}

      <div className="tabbar" role="tablist">
        {(['all', 'local', 'global'] as const).map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {t(`tabs.${tab}`)}
          </button>
        ))}
      </div>

      <div className="settings">
        <label>
          {t('settings.language')}
          <select
            aria-label={t('settings.language')}
            value={i18n.locale}
            onChange={(e) => i18n.setLocale(e.target.value)}
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('settings.theme')}
          <select aria-label={t('settings.theme')} onChange={(e) => document.documentElement.setAttribute('data-theme', e.target.value)}>
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>

      <div className="container">
        {isOffline ? (
          <div className="offline" role="status">
            {t('offline.message')}
          </div>
        ) : null}

        {isLoading && articles.length === 0 ? (
          <div className="grid" aria-busy="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <ShimmerCard key={i} />
            ))}
          </div>
        ) : null}

        {!isLoading && showArticles.length === 0 ? (
          <div className="offline" role="status">
            {t('noResults')}
          </div>
        ) : null}

        <div className="grid">
          <AnimatePresence mode="popLayout">
            {showArticles.map((a) => (
              <ArticleCard key={a.link} article={a} relativeTime={relativeTime} />
            ))}
          </AnimatePresence>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', padding: 16 }}>
          <button className="retry" onClick={onRefresh}>{t('actions.refresh')}</button>
        </div>

        {isOffline ? <ErrorRetry onRetry={onRefresh} /> : null}
      </div>
    </div>
  );
}

export function AppShell() {
  const { splashVisible } = useAppState();
  return (
    <AnimatePresence>
      {splashVisible ? (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'grid', placeItems: 'center', height: '100vh' }}
        >
          <div style={{ textAlign: 'center', fontWeight: 700 }}>Flux – RSS</div>
        </motion.div>
      ) : (
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/article" element={<ArticleDetail />} />
        </Routes>
      )}
    </AnimatePresence>
  );
}

export function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
}
