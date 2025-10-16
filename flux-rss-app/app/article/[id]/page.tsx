'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/store/useStore';
import { useTranslation } from '@/hooks/useTranslation';
import { Article } from '@/types';
import { relativeTime } from '@/utils/helpers';

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { t, locale } = useTranslation();
  const articles = useStore(state => state.articles);
  const [article, setArticle] = useState<Article | null>(null);
  
  useEffect(() => {
    const decodedLink = decodeURIComponent(params.id);
    const found = articles.find(a => a.link === decodedLink);
    setArticle(found || null);
  }, [params.id, articles]);
  
  if (!article) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Article not found
          </h2>
          <Link 
            href="/"
            className="text-primary hover:underline"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Header with back button */}
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back</span>
          </button>
        </div>
      </header>
      
      {/* Article content */}
      <article className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero image with animation */}
        {article.image && (
          <div className="relative w-full h-96 mb-8 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover animate-fade-in"
              priority
              unoptimized
            />
          </div>
        )}
        
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
          {article.title}
        </h1>
        
        {/* Meta info */}
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
          <span className="font-medium">{article.source}</span>
          <span className="mx-2">•</span>
          <span>{relativeTime(article.publishedAt, locale)}</span>
        </div>
        
        {/* Content */}
        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            {article.summary}
          </p>
        </div>
        
        {/* Read original button */}
        <div className="flex justify-center pt-6">
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-md"
          >
            {t('article.readOriginal')}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </article>
    </div>
  );
}
