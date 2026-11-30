'use client';

import { useState } from 'react';
import Link from 'next/link';
import { findPlaygroundIdForResource } from '../playgrounds/registry';
import type { CatalogResponse, User } from '../types';

interface HomePageProps {
  catalog: CatalogResponse | null;
  user: User | null;
}

export function HomePage({ catalog, user }: HomePageProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const groups = catalog?.groups ?? [];
  const visibleGroups =
    selectedGroup === 'all' ? groups : groups.filter((g) => g.id === selectedGroup);

  return (
    <div className="grid gap-6">
      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="mt-0 mb-2 text-2xl font-bold tracking-tight">
          Instant Mock REST APIs for Frontend Developers
        </h2>
        <p className="m-0 max-w-3xl text-muted">
          Build and ship frontend projects without waiting on a backend. Sign up for a free API key
          and fetch realistic users, products, posts, comments, carts, and todos with pagination,
          search, sorting, filtering, and simulated network latency or error codes.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <Link
            href={user ? '/keys' : '/auth'}
            className="inline-flex items-center justify-center rounded-lg border border-transparent bg-accent px-4 py-[0.55rem] text-[0.9rem] font-semibold text-accent-contrast no-underline"
          >
            {user ? 'Manage My API Keys' : 'Get Your Free API Key'}
          </Link>
          <Link
            href="/playground"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-surface-muted px-4 py-[0.55rem] text-[0.9rem] font-semibold text-text no-underline"
          >
            Open Live Playground
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-surface-muted px-4 py-[0.55rem] text-[0.9rem] font-semibold text-text no-underline"
          >
            Read API Docs
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        <div className="rounded-xl border border-border bg-surface p-5">
          <h3 className="mt-0 mb-2 text-[1.17rem] font-bold">1. Get a Free Key</h3>
          <p className="m-0 text-[0.9rem] text-muted">
            Create an account in seconds and receive an instant <code>aph_live_...</code> key.
            100% free today, with clean plan tiers ready for future scaling.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5">
          <h3 className="mt-0 mb-2 text-[1.17rem] font-bold">2. Fetch Any Dataset</h3>
          <p className="m-0 text-[0.9rem] text-muted">
            Pass your key in <code>x-api-key</code>, <code>Authorization: Bearer</code>, or{' '}
            <code>?apiKey=</code>. CORS is enabled for every origin.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-surface p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="m-0 text-[1.17rem] font-bold">
            Mock Datasets by Category ({catalog?.datasets.length ?? 0})
          </h3>
          <Link href="/docs" className="text-[0.9rem] text-muted">
            View full docs →
          </Link>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
              selectedGroup === 'all'
                ? 'border-transparent bg-accent text-accent-contrast'
                : 'border-border bg-surface-muted text-text'
            }`}
          >
            All ({catalog?.datasets.length ?? 0})
          </button>
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group.id)}
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                selectedGroup === group.id
                  ? 'border-transparent bg-accent text-accent-contrast'
                  : 'border-border bg-surface-muted text-text'
              }`}
            >
              {group.label} ({group.datasets.length})
            </button>
          ))}
        </div>

        <div className="grid gap-6">
          {visibleGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-3 border-b border-border pb-2">
                <h4 className="m-0 text-base font-bold">{group.label}</h4>
                <p className="m-0 text-xs text-muted">{group.description}</p>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
                {group.datasets.map((ds) => (
                  <div key={ds.name} className="rounded-xl border border-border bg-surface p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong>{ds.label}</strong>
                      <span className="inline-flex items-center rounded-full border border-border bg-surface-muted px-[0.6rem] py-[0.2rem] text-xs font-semibold text-accent">
                        {ds.count} items
                      </span>
                    </div>
                    <p className="my-2 text-sm text-muted">{ds.description}</p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <code className="text-xs">{ds.endpoint}</code>
                      <Link
                        href={`/playground/${findPlaygroundIdForResource(ds.name)}?resource=${encodeURIComponent(ds.name)}`}
                        className="inline-flex items-center justify-center rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-text no-underline"
                      >
                        Try it
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="mb-3 border-b border-border pb-2">
              <h4 className="m-0 text-base font-bold">AI &amp; Document Tools</h4>
              <p className="m-0 text-xs text-muted">Standalone multipart file upload &amp; document scanner microservice.</p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
              <div className="rounded-xl border border-border bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>AI Scanner Service</strong>
                  <span className="inline-flex items-center rounded-full border border-border bg-surface-muted px-[0.6rem] py-[0.2rem] text-xs font-semibold text-accent">
                    port 4007
                  </span>
                </div>
                <p className="my-2 text-sm text-muted">
                  Upload PDFs, images, or text documents via multipart/form-data to <code>/api/v1/aicanner/scan</code>.
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <code className="text-xs">POST /api/v1/aicanner/scan</code>
                  <Link
                    href="/playground/aicanner"
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-text no-underline"
                  >
                    Try it
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
