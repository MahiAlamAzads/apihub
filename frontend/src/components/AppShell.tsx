'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { api, getStoredToken, setStoredToken } from '../api';
import { ThemeToggle } from './ThemeToggle';
import type { ApiKey, CatalogResponse, User } from '../types';

interface AppContextValue {
  user: User | null;
  keys: ApiKey[];
  catalog: CatalogResponse | null;
  explorerKey: string;
  bootstrapping: boolean;
  setExplorerKey: (val: string) => void;
  loadKeys: () => Promise<void>;
  handleAuthenticated: (authedUser: User, initialKey?: ApiKey) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppShell');
  }
  return ctx;
}

const navLinkCls =
  'nav-link relative inline-flex items-center rounded-lg px-[0.85rem] py-[0.45rem] text-[0.92rem] font-semibold text-muted no-underline hover:bg-surface-muted hover:text-text';

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const [user, setUser] = useState<User | null>(null);
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [explorerKey, setExplorerKey] = useState('');
  const [bootstrapping, setBootstrapping] = useState(true);

  const loadKeys = useCallback(async () => {
    try {
      const res = await api.listKeys();
      const nextKeys = Array.isArray(res?.keys) ? res.keys : [];
      setKeys(nextKeys);
      setExplorerKey((prev) => prev || nextKeys.find((k) => k.active)?.key || '');
    } catch {
      setKeys([]);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const cat = await api.getCatalog();
        if (active) setCatalog(cat);
      } catch {
        // Backend may still be starting
      }

      if (getStoredToken()) {
        try {
          const me = await api.me();
          if (active) {
            setUser(me.user);
            await loadKeys();
          }
        } catch {
          setStoredToken(null);
        }
      }
      if (active) setBootstrapping(false);
    }
    init();
    return () => {
      active = false;
    };
  }, [loadKeys]);

  function handleAuthenticated(authedUser: User, initialKey?: ApiKey) {
    setUser(authedUser);
    if (initialKey) {
      setKeys([initialKey]);
      setExplorerKey(initialKey.key);
    } else {
      void loadKeys();
    }
  }

  function handleSignOut() {
    setStoredToken(null);
    setUser(null);
    setKeys([]);
    setExplorerKey('');
  }

  return (
    <AppContext.Provider
      value={{
        user,
        keys,
        catalog,
        explorerKey,
        bootstrapping,
        setExplorerKey,
        loadKeys,
        handleAuthenticated,
      }}
    >
      <div className="mx-auto max-w-[1120px] px-4 pt-6 pb-16">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link href="/" className="flex items-center gap-3 text-inherit no-underline">
            <h1 className="m-0 text-[1.4rem] font-bold tracking-[-0.02em]">APIHub</h1>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted px-[0.6rem] py-[0.2rem] text-xs font-semibold text-accent">
              Free Mock APIs
            </span>
          </Link>

          <nav aria-label="Primary">
            <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
              <li>
                <Link href="/" aria-current={pathname === '/' ? 'page' : undefined} className={navLinkCls}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/docs" aria-current={pathname.startsWith('/docs') ? 'page' : undefined} className={navLinkCls}>
                  API Docs
                </Link>
              </li>
              <li>
                <Link
                  href="/playground"
                  aria-current={pathname.startsWith('/playground') ? 'page' : undefined}
                  className={navLinkCls}
                >
                  Playground
                </Link>
              </li>
              <li>
                <Link href="/keys" aria-current={pathname.startsWith('/keys') ? 'page' : undefined} className={navLinkCls}>
                  {user ? `My Keys (${keys.length})` : 'API Keys'}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle />
            {user ? (
              <>
                <span className="text-sm text-muted">{user.email}</span>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-muted px-4 py-[0.55rem] text-[0.9rem] font-semibold text-text cursor-pointer"
                  onClick={handleSignOut}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent bg-accent px-4 py-[0.55rem] text-[0.9rem] font-semibold text-accent-contrast no-underline"
              >
                Get Free API Key
              </Link>
            )}
          </div>
        </header>

        <main>{children}</main>
      </div>
    </AppContext.Provider>
  );
}
