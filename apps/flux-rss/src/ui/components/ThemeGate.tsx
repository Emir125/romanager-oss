import React, { useEffect, useState } from 'react';

export function ThemeGate({ children }: { children: React.ReactNode }){
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem('flux.theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    setReady(true);
  }, []);
  if (!ready) return null;
  return <>{children}</>;
}
