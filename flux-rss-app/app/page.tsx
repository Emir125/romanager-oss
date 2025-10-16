'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { TabBar } from '@/components/TabBar';
import { ArticleList } from '@/components/ArticleList';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header />
      <TabBar />
      <main className="py-4">
        <ArticleList />
      </main>
    </div>
  );
}
