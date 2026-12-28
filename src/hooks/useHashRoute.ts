import { useCallback, useEffect, useRef, useState } from 'react';

export type PageRoute = 'home' | 'services' | 'corridors' | 'fleet' | 'about' | 'contact';

export interface RouteState {
  page: PageRoute;
  param?: string;
}

const VALID_PAGES = new Set<PageRoute>([
  'home',
  'services',
  'corridors',
  'fleet',
  'about',
  'contact',
]);

function parseHash(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };
  const [rawPage, rawParam] = cleaned.split('/').filter(Boolean);
  const candidate = rawPage?.toLowerCase() as PageRoute;
  if (VALID_PAGES.has(candidate)) {
    return { page: candidate, param: rawParam ? decodeURIComponent(rawParam) : undefined };
  }
  return { page: 'home' };
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() => {
    if (typeof window === 'undefined') return { page: 'home' };
    return parseHash(window.location.hash);
  });
  const prevPageRef = useRef<PageRoute>(route.page);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      const pageChanged = next.page !== prevPageRef.current;
      prevPageRef.current = next.page;
      setRoute(next);
      if (pageChanged) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, param?: string) => {
    const nextHash =
      page === 'home'
        ? '#/'
        : param
        ? `#/${page}/${encodeURIComponent(param)}`
        : `#/${page}`;
    const pageChanged = page !== prevPageRef.current;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      prevPageRef.current = page;
      setRoute({ page, param });
      if (pageChanged) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  return { route, navigate };
}
