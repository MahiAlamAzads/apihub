'use client';

import { useState } from 'react';
import Link from 'next/link';
import { findPlaygroundIdForResource } from '../playgrounds/registry';
import type { CatalogResponse } from '../types';

interface DocsPageProps {
  catalog: CatalogResponse | null;
}

export function DocsPage({ catalog }: DocsPageProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const groups = catalog?.groups ?? [];
  const visibleGroups =
    selectedGroup === 'all' ? groups : groups.filter((g) => g.id === selectedGroup);

  return (
    <div className="grid gap-5">
      <div className="rounded-xl border border-border bg-surface p-5">
        <h2 className="mt-0 mb-2 text-xl font-bold">API Documentation</h2>
        <p className="text-sm text-muted">
          All <code>/api/v1/*</code> endpoints require an active free API key. Pass it using any of these methods:
        </p>
        <pre>{`// Option 1: Request header (recommended)
fetch("http://localhost:4000/api/v1/products", {
  headers: { "x-api-key": "YOUR_FREE_API_KEY" }
});

// Option 2: Bearer token
fetch("http://localhost:4000/api/v1/products", {
  headers: { "Authorization": "Bearer YOUR_FREE_API_KEY" }
});

// Option 3: Query parameter
fetch("http://localhost:4000/api/v1/products?apiKey=YOUR_FREE_API_KEY");`}</pre>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="mt-0 mb-3 text-[1.17rem] font-bold">
          Mock Endpoints by Category ({catalog?.datasets.length ?? 0})
        </h3>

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
                    <code className="text-xs">GET {ds.endpoint}</code>
                    <div className="my-2 flex flex-wrap gap-1.5">
                      {ds.fields.map((f) => (
                        <span
                          key={f}
                          className="rounded-md border border-border bg-surface-muted px-2 py-0.5 text-xs"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/playground/${findPlaygroundIdForResource(ds.name)}?resource=${encodeURIComponent(ds.name)}`}
                      className="mt-2 inline-flex items-center justify-center rounded-lg border border-border bg-surface-muted px-3.5 py-1.5 text-sm font-semibold text-text no-underline"
                    >
                      Open in Playground
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="mt-0 mb-3 text-[1.17rem] font-bold">Utility &amp; Nested Routes</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="px-3 py-2.5 font-semibold">Method</th>
                <th className="px-3 py-2.5 font-semibold">Endpoint</th>
                <th className="px-3 py-2.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {(catalog?.extraRoutes ?? []).map((route) => (
                <tr key={route.path} className="border-b border-border">
                  <td className="px-3 py-2.5"><code>{route.method}</code></td>
                  <td className="px-3 py-2.5"><code>{route.path}</code></td>
                  <td className="px-3 py-2.5">{route.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="mt-0 mb-3 text-[1.17rem] font-bold">Query Parameters</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                <th className="px-3 py-2.5 font-semibold">Parameter</th>
                <th className="px-3 py-2.5 font-semibold">Example</th>
                <th className="px-3 py-2.5 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {(catalog?.queryParams ?? []).map((qp) => (
                <tr key={qp.name} className="border-b border-border">
                  <td className="px-3 py-2.5"><code>{qp.name}</code></td>
                  <td className="px-3 py-2.5"><code>{qp.example}</code></td>
                  <td className="px-3 py-2.5">{qp.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
