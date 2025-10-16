'use client';

import React, { useEffect } from 'react';
import { useStore } from '@/store/useStore';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initializeApp = useStore(state => state.initializeApp);
  
  useEffect(() => {
    initializeApp();
  }, [initializeApp]);
  
  return <>{children}</>;
}
