'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types';
import { relativeTime } from '@/utils/helpers';
import { useTranslation } from '@/hooks/useTranslation';

interface ArticleCardProps {
  article: Article;
  index: number;
}

export function ArticleCard({ article, index }: ArticleCardProps) {
  const { locale } = useTranslation();
  
  return (
    <Link 
      href={`/article/${encodeURIComponent(article.link)}`}
      className="block group"
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden m-3">
        {/* Image */}
        <div className="relative w-full h-48 bg-gray-200 dark:bg-gray-700">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg 
                className="w-16 h-16 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                />
              </svg>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h2 className="font-bold text-lg leading-snug mb-2 line-clamp-2 text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors">
            {article.title}
          </h2>
          
          {/* Summary */}
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3 line-clamp-3">
            {article.summary}
          </p>
          
          {/* Footer */}
          <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
            <span className="font-medium">{article.source}</span>
            <span className="mx-2">•</span>
            <span>{relativeTime(article.publishedAt, locale)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
