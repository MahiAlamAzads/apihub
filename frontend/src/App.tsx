import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { api, getStoredToken, setStoredToken } from './api';
import { HomePage } from './pages/HomePage';
import { DocsPage } from './pages/DocsPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { KeysPage } from './pages/KeysPage';
import { AuthPage } from './pages/AuthPage';
import { ThemeToggle } from './components/ThemeToggle';
import type { ApiKey, CatalogResponse, User } from './types';

const navLinkCls =
  'nav-link relative inline-flex items-center rounded-lg px-[0.85rem] py-[0.45rem] text-[0.92rem] font-semibold text-muted no-underline hover:bg-surface-muted hover:text-text';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [explorerKey, setExplorerKey] = useState('');
  const [bootstrapping, setBootstrapping] = useState(true);

  const loadKeys = useCallback(async () => {
    try {
      const res = await api.listKeys();
      setKeys(res.keys);
      setExplorerKey((prev) => prev || res.keys.find((k) => k.active)?.key || '');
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
    <div className="mx-auto max-w-[1120px] px-4 pt-6 pb-16">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <Link to="/" className="flex items-center gap-3 text-inherit no-underline">
          <h1 className="m-0 text-[1.4rem] font-bold tracking-[-0.02em]">APIHub</h1>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted px-[0.6rem] py-[0.2rem] text-xs font-semibold text-accent">
            Free Mock APIs
          </span>
        </Link>

        <nav aria-label="Primary">
          <ul className="m-0 flex list-none flex-wrap gap-1 p-0">
            <li>
              <NavLink to="/" end className={navLinkCls}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/docs" className={navLinkCls}>
                API Docs
              </NavLink>
            </li>
            <li>
              <NavLink to="/playground" className={navLinkCls}>
                Playground
              </NavLink>
            </li>
            <li>
              <NavLink to="/keys" className={navLinkCls}>
                {user ? `My Keys (${keys.length})` : 'API Keys'}
              </NavLink>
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
              to="/auth"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent bg-accent px-4 py-[0.55rem] text-[0.9rem] font-semibold text-accent-contrast no-underline"
            >
              Get Free API Key
            </Link>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage catalog={catalog} user={user} />} />
          <Route path="/docs" element={<DocsPage catalog={catalog} />} />
          <Route
            path="/playground"
            element={
              <PlaygroundPage
                catalog={catalog}
                apiKey={explorerKey}
                onApiKeyChange={setExplorerKey}
                onRequestCompleted={() => {
                  if (user) void loadKeys();
                }}
              />
            }
          />
          <Route
            path="/playground/:serviceId"
            element={
              <PlaygroundPage
                catalog={catalog}
                apiKey={explorerKey}
                onApiKeyChange={setExplorerKey}
                onRequestCompleted={() => {
                  if (user) void loadKeys();
                }}
              />
            }
          />
          <Route
            path="/keys"
            element={
              <KeysPage
                bootstrapping={bootstrapping}
                user={user}
                keys={keys}
                onKeysChanged={() => void loadKeys()}
                onSelectKeyForExplorer={setExplorerKey}
              />
            }
          />
          <Route
            path="/auth"
            element={
              user ? <Navigate to="/keys" replace /> : <AuthPage onAuthenticated={handleAuthenticated} />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
