'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { useTranslation } from '@/hooks/useTranslation';
import { SupportedLocale, ThemeMode } from '@/types';

export default function SettingsPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const locale = useStore(state => state.locale);
  const themeMode = useStore(state => state.themeMode);
  const setLocale = useStore(state => state.setLocale);
  const setThemeMode = useStore(state => state.setThemeMode);
  
  const languages: { code: SupportedLocale; name: string; nativeName: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'fr', name: 'French', nativeName: 'Français' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  ];
  
  const themes: { mode: ThemeMode; label: string }[] = [
    { mode: 'system', label: t('settings.themeSystem') },
    { mode: 'light', label: t('settings.themeLight') },
    { mode: 'dark', label: t('settings.themeDark') },
  ];
  
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>{t('settings.title')}</span>
          </button>
        </div>
      </header>
      
      {/* Settings content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Language settings */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('settings.language')}
          </h2>
          <div className="space-y-2">
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => setLocale(lang.code)}
                className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-colors ${
                  locale === lang.code
                    ? 'border-primary bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getFlagEmoji(lang.code)}</span>
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {lang.nativeName}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {lang.name}
                    </div>
                  </div>
                </div>
                {locale === lang.code && (
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </section>
        
        {/* Theme settings */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('settings.theme')}
          </h2>
          <div className="space-y-2">
            {themes.map(theme => (
              <button
                key={theme.mode}
                onClick={() => setThemeMode(theme.mode)}
                className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-colors ${
                  themeMode === theme.mode
                    ? 'border-primary bg-blue-50 dark:bg-blue-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getThemeIcon(theme.mode)}</span>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {theme.label}
                  </div>
                </div>
                {themeMode === theme.mode && (
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function getFlagEmoji(locale: string): string {
  const flags: Record<string, string> = {
    en: '🇬🇧',
    tr: '🇹🇷',
    es: '🇪🇸',
    fr: '🇫🇷',
    pt: '🇵🇹',
    ru: '🇷🇺',
    zh: '🇨🇳',
    ar: '🇸🇦',
    hi: '🇮🇳',
  };
  return flags[locale] || '🌐';
}

function getThemeIcon(mode: ThemeMode): string {
  const icons: Record<ThemeMode, string> = {
    system: '💻',
    light: '☀️',
    dark: '🌙',
  };
  return icons[mode];
}
