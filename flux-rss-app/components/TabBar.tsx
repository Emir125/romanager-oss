'use client';

import React from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { useStore } from '@/store/useStore';
import { FeedTab } from '@/types';

export function TabBar() {
  const { t } = useTranslation();
  const currentTab = useStore(state => state.currentTab);
  const setCurrentTab = useStore(state => state.setCurrentTab);
  
  const tabs: { id: FeedTab; label: string }[] = [
    { id: 'all', label: t('tabs.all') },
    { id: 'local', label: t('tabs.local') },
    { id: 'global', label: t('tabs.global') },
  ];
  
  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex space-x-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
