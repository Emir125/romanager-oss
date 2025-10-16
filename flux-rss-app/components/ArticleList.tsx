'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '@/store/useStore';
import { ArticleCard } from './ArticleCard';
import { ArticleListSkeleton } from './ArticleCardSkeleton';
import { OfflineMessage } from './OfflineMessage';
import { EmptyState } from './EmptyState';
import { useTranslation } from '@/hooks/useTranslation';

export function ArticleList() {
  const { t } = useTranslation();
  const filteredArticles = useStore(state => state.filteredArticles);
  const isLoading = useStore(state => state.isLoading);
  const isOffline = useStore(state => state.isOffline);
  const refreshNews = useStore(state => state.refreshNews);
  const searchQuery = useStore(state => state.searchQuery);
  
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const touchStartY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Pull to refresh handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (containerRef.current && containerRef.current.scrollTop === 0) {
      touchStartY.current = e.touches[0].clientY;
    }
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    if (containerRef.current && containerRef.current.scrollTop === 0 && !isRefreshing) {
      const touchY = e.touches[0].clientY;
      const distance = touchY - touchStartY.current;
      if (distance > 0) {
        setPullDistance(Math.min(distance, 100));
      }
    }
  };
  
  const handleTouchEnd = async () => {
    if (pullDistance > 60 && !isRefreshing) {
      setIsRefreshing(true);
      await refreshNews();
      setIsRefreshing(false);
    }
    setPullDistance(0);
  };
  
  // Lazy load: limit to 50 visible articles
  const visibleArticles = filteredArticles.slice(0, 50);
  
  if (isLoading && filteredArticles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto">
        <ArticleListSkeleton count={4} />
      </div>
    );
  }
  
  if (isOffline && filteredArticles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto">
        <OfflineMessage onRetry={refreshNews} />
      </div>
    );
  }
  
  if (filteredArticles.length === 0 && searchQuery) {
    return (
      <div className="max-w-7xl mx-auto">
        <EmptyState />
      </div>
    );
  }
  
  return (
    <div 
      ref={containerRef}
      className="max-w-7xl mx-auto relative"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull to refresh indicator */}
      {pullDistance > 0 && (
        <div 
          className="absolute top-0 left-0 right-0 flex justify-center items-center transition-transform"
          style={{ transform: `translateY(${pullDistance - 40}px)` }}
        >
          <div className="bg-primary text-white px-4 py-2 rounded-full text-sm">
            {pullDistance > 60 ? '↓ Release to refresh' : '↓ Pull to refresh'}
          </div>
        </div>
      )}
      
      {/* Offline banner */}
      {isOffline && filteredArticles.length > 0 && (
        <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-400 p-4 m-3">
          <p className="text-sm text-yellow-700 dark:text-yellow-200">
            {t('offline.usingCache')}
          </p>
        </div>
      )}
      
      {/* Article grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8">
        {visibleArticles.map((article, index) => (
          <ArticleCard key={`${article.link}-${index}`} article={article} index={index} />
        ))}
      </div>
      
      {/* Loading more indicator */}
      {isRefreshing && (
        <div className="flex justify-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      )}
    </div>
  );
}
