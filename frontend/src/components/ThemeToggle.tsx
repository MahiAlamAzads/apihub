import { useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme(): 'light' | 'dark' | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(scheme: 'light' | 'dark' | null) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme ?? 'light dark');
  }
}

export function ThemeToggle() {
  const [rendered, setRendered] = useState<'light' | 'dark'>(() => getStoredScheme() ?? getSystemScheme());

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const sync = () => {
      const stored = getStoredScheme();
      applyMetaScheme(stored);
      setRendered(stored ?? (mq.matches ? 'dark' : 'light'));
    };

    mq.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  function handleToggle() {
    const system = getSystemScheme();
    const target: 'light' | 'dark' = rendered === 'dark' ? 'light' : 'dark';

    try {
      if (target !== system) {
        localStorage.setItem(STORAGE_KEY, target);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors and still apply to current session
    }

    applyMetaScheme(target !== system ? target : null);
    setRendered(target);
  }

  return (
    <button
      type="button"
      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-muted px-4 py-[0.55rem] text-[0.9rem] font-semibold text-text cursor-pointer"
      onClick={handleToggle}
      aria-label={rendered === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={rendered === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {rendered === 'dark' ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
}
