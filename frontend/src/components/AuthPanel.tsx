'use client';

import { useState, type FormEvent } from 'react';
import { api, setStoredToken } from '../api';
import type { ApiKey, User } from '../types';

interface AuthPanelProps {
  onAuthenticated: (user: User, initialKey?: ApiKey) => void;
}

const inputCls =
  'w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text';
const btnCls =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-muted px-4 py-2 text-sm font-semibold text-text cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';
const primaryBtnCls =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

export function AuthPanel({ onAuthenticated }: AuthPanelProps) {
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === 'register') {
        const res = await api.register({ name, email, password });
        setStoredToken(res.token);
        onAuthenticated(res.user, res.apiKey);
      } else {
        const res = await api.login({ email, password });
        setStoredToken(res.token);
        onAuthenticated(res.user);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-surface p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className={mode === 'register' ? primaryBtnCls : btnCls}
          onClick={() => {
            setMode('register');
            setError(null);
          }}
        >
          Create Free Account
        </button>
        <button
          type="button"
          className={mode === 'login' ? primaryBtnCls : btnCls}
          onClick={() => {
            setMode('login');
            setError(null);
          }}
        >
          Sign In
        </button>
      </div>

      {error && (
        <div
          className="mb-4 rounded-lg border border-danger bg-surface-muted px-4 py-3 text-sm text-danger"
          role="alert"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <div>
            <label htmlFor="auth-name" className="mb-1 block text-sm font-semibold">
              Full Name
            </label>
            <input
              id="auth-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Amina Rahman"
              className={inputCls}
            />
            <div className="error-msg mt-1 hidden text-xs text-danger">
              Please enter at least 2 characters.
            </div>
          </div>
        )}

        <div>
          <label htmlFor="auth-email" className="mb-1 block text-sm font-semibold">
            Email Address
          </label>
          <span className="mb-1.5 block text-xs text-muted">Format: you@example.com</span>
          <input
            id="auth-email"
            name="email"
            type="email"
            autoComplete="username"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dev@example.com"
            className={inputCls}
          />
          <div className="error-msg mt-1 hidden text-xs text-danger">
            Enter a valid email address such as you@example.com.
          </div>
        </div>

        <div>
          <label htmlFor="auth-password" className="mb-1 block text-sm font-semibold">
            Password
          </label>
          <span className="mb-1.5 block text-xs text-muted">Minimum 6 characters</span>
          <div className="flex items-center gap-2">
            <input
              id="auth-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputCls}
            />
            <button
              type="button"
              className={btnCls}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <div className="error-msg mt-1 hidden text-xs text-danger">
            Password must be at least 6 characters long.
          </div>
        </div>

        <button type="submit" className={`${primaryBtnCls} w-full`} disabled={loading}>
          {loading
            ? 'Please wait...'
            : mode === 'register'
              ? 'Create Free Account & Get API Key'
              : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
