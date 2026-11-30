'use client';

import { useState, type FormEvent } from 'react';
import { api } from '../api';
import type { ApiKey, User } from '../types';

interface KeysDashboardProps {
  user: User;
  keys: ApiKey[];
  onKeysChanged: () => void;
  onSelectKeyForExplorer: (keyValue: string) => void;
}

const btnCls =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-sm font-semibold text-text cursor-pointer';

export function KeysDashboard({
  user,
  keys,
  onKeysChanged,
  onSelectKeyForExplorer,
}: KeysDashboardProps) {
  const [newKeyName, setNewKeyName] = useState('');
  const [creating, setCreating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      await api.createKey(newKeyName || 'New Project Key');
      setNewKeyName('');
      onKeysChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create API key.');
    } finally {
      setCreating(false);
    }
  }

  async function handleToggle(key: ApiKey) {
    setError(null);
    try {
      await api.toggleKey(key.id, !key.active);
      onKeysChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update API key.');
    }
  }

  async function handleDelete(keyId: string) {
    setError(null);
    try {
      await api.deleteKey(keyId);
      onKeysChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete API key.');
    }
  }

  async function handleCopy(key: ApiKey) {
    await navigator.clipboard.writeText(key.key);
    setCopiedId(key.id);
    setTimeout(() => setCopiedId((curr) => (curr === key.id ? null : curr)), 1800);
  }

  return (
    <div className="grid gap-5">
      <div className="rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="m-0 mb-1 text-lg font-bold">Welcome, {user.name}</h3>
            <p className="m-0 text-sm text-muted">
              {user.email} • Plan:{' '}
              <span className="inline-flex items-center rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-accent">
                {user.plan.toUpperCase()} (Free Forever Tier)
              </span>
            </p>
          </div>
          <span className="text-sm text-muted">Up to 5 free API keys</span>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="mt-0 mb-3 text-lg font-bold">Create a New API Key</h3>
        {error && (
          <div
            className="mb-3 rounded-lg border border-danger bg-surface-muted px-4 py-3 text-sm text-danger"
            role="alert"
          >
            {error}
          </div>
        )}
        <form onSubmit={handleCreate} className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            aria-label="API Key Name"
            placeholder="e.g. React E-Commerce Prototype"
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            className="min-w-60 flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text"
          />
          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center justify-center rounded-lg border border-transparent bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast cursor-pointer disabled:opacity-60"
          >
            {creating ? 'Creating...' : 'Generate Free Key'}
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="mt-0 mb-3 text-lg font-bold">Your API Keys ({keys.length}/5)</h3>
        {keys.length === 0 ? (
          <p className="text-sm text-muted">
            No API keys yet. Generate one above to start fetching mock data.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                  <th className="px-3 py-2.5 font-semibold">Name</th>
                  <th className="px-3 py-2.5 font-semibold">API Key</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-3 py-2.5 font-semibold">Requests</th>
                  <th className="px-3 py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {keys.map((item) => (
                  <tr key={item.id} className="border-b border-border">
                    <td className="px-3 py-2.5 font-semibold">{item.name}</td>
                    <td className="px-3 py-2.5">
                      <code>{item.prefix}••••••••</code>
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-flex items-center rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-semibold ${
                          item.active ? 'text-success' : 'text-danger'
                        }`}
                      >
                        {item.active ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">{item.requestCount}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button type="button" className={btnCls} onClick={() => handleCopy(item)}>
                          {copiedId === item.id ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                          type="button"
                          className={btnCls}
                          onClick={() => onSelectKeyForExplorer(item.key)}
                        >
                          Use in Explorer
                        </button>
                        <button type="button" className={btnCls} onClick={() => handleToggle(item)}>
                          {item.active ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          type="button"
                          className={`${btnCls} text-danger`}
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
