import React, { useState, useEffect, useCallback } from 'react';
import RootLayout from '../app/layout';
import HomePage from '../app/page';
import FormationsPage from '../app/formations/page';
import FormationDetailPage from '../app/formations/[slug]/page';
import InscriptionPage from '../app/inscription/page';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      return pathname && pathname !== '' ? pathname : '/';
    }
    return '/';
  });

  const navigate = useCallback((path: string) => {
    if (typeof window !== 'undefined') {
      try {
        window.history.pushState({}, '', path);
      } catch {
        // Fallback for sandboxed iframes where pushState may be restricted
      }
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Intercept standard anchor clicks for internal paths
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (
        href &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        !target.getAttribute('target') &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [navigate]);

  // Page Routing Logic
  const renderCurrentPage = () => {
    // Normalise trailing slash if not root
    const cleanPath = currentPath.length > 1 && currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath;

    if (cleanPath === '/' || cleanPath === '') {
      return <HomePage onNavigate={navigate} />;
    }

    if (cleanPath === '/formations') {
      return <FormationsPage onNavigate={navigate} />;
    }

    if (cleanPath.startsWith('/formations/')) {
      const slug = cleanPath.replace('/formations/', '');
      return <FormationDetailPage slug={slug} onNavigate={navigate} />;
    }

    if (cleanPath === '/inscription') {
      return <InscriptionPage onNavigate={navigate} />;
    }

    // Default fallback to Home
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <RootLayout currentPath={currentPath} onNavigate={navigate}>
      {renderCurrentPage()}
    </RootLayout>
  );
}

