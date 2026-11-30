'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { KeysDashboard } from '../components/KeysDashboard';
import type { ApiKey, User } from '../types';

interface KeysPageProps {
  bootstrapping: boolean;
  user: User | null;
  keys: ApiKey[];
  onKeysChanged: () => void;
  onSelectKeyForExplorer: (keyValue: string) => void;
}

export function KeysPage({
  bootstrapping,
  user,
  keys,
  onKeysChanged,
  onSelectKeyForExplorer,
}: KeysPageProps) {
  const router = useRouter();

  if (bootstrapping) {
    return <p className="text-sm text-muted">Loading your API keys...</p>;
  }

  if (!user) {
    return (
      <div className="max-w-lg rounded-xl border border-border bg-surface p-5">
        <h2 className="mt-0 mb-2 text-xl font-bold">Sign in to Manage API Keys</h2>
        <p className="mb-4 text-sm text-muted">
          Create a free APIHub account or sign in to generate, copy, and monitor your API keys.
        </p>
        <Link
          href="/auth"
          className="inline-flex items-center justify-center rounded-lg border border-transparent bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast no-underline"
        >
          Sign In / Create Free Account
        </Link>
      </div>
    );
  }

  return (
    <KeysDashboard
      user={user}
      keys={keys}
      onKeysChanged={onKeysChanged}
      onSelectKeyForExplorer={(keyValue) => {
        onSelectKeyForExplorer(keyValue);
        router.push('/playground');
      }}
    />
  );
}
