'use client';

import React from 'react';

export function ArticleCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden m-3 animate-pulse">
      {/* Image skeleton */}
      <div className="w-full h-48 bg-gray-300 dark:bg-gray-700" />
      
      {/* Content skeleton */}
      <div className="p-4">
        {/* Title skeleton */}
        <div className="space-y-2 mb-3">
          <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-5/6" />
          <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-4/6" />
        </div>
        
        {/* Summary skeleton */}
        <div className="space-y-2 mb-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4" />
        </div>
        
        {/* Footer skeleton */}
        <div className="flex items-center space-x-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-20" />
          <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-16" />
        </div>
      </div>
    </div>
  );
}

export function ArticleListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <ArticleCardSkeleton key={i} />
      ))}
    </>
  );
}
