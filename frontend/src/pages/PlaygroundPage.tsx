import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { CatalogResponse } from '../types';

interface PlaygroundPageProps {
  catalog: CatalogResponse | null;
  apiKey: string;
  onApiKeyChange: (val: string) => void;
  onRequestCompleted?: () => void;
}

const inputCls =
  'w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text';

export function PlaygroundPage({
  catalog,
  apiKey,
  onApiKeyChange,
  onRequestCompleted,
}: PlaygroundPageProps) {
  const [searchParams] = useSearchParams();
  const initialResource = searchParams.get('resource') || 'products';

  const [resource, setResource] = useState(initialResource);
  const [page, setPage] = useState('1');
  const [limit, setLimit] = useState('5');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [fields, setFields] = useState('');
  const [delay, setDelay] = useState('');
  const [status, setStatus] = useState('');

  const [responseText, setResponseText] = useState<string | null>(null);
  const [responseMeta, setResponseMeta] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const param = searchParams.get('resource');
    if (param) setResource(param);
  }, [searchParams]);

  const queryParts: string[] = [];
  if (page) queryParts.push(`page=${encodeURIComponent(page)}`);
  if (limit) queryParts.push(`limit=${encodeURIComponent(limit)}`);
  if (search.trim()) queryParts.push(`q=${encodeURIComponent(search.trim())}`);
  if (sort.trim()) {
    queryParts.push(`sort=${encodeURIComponent(sort.trim())}`);
    queryParts.push(`order=${order}`);
  }
  if (fields.trim()) queryParts.push(`fields=${encodeURIComponent(fields.trim())}`);
  if (delay.trim()) queryParts.push(`delay=${encodeURIComponent(delay.trim())}`);
  if (status.trim()) queryParts.push(`status=${encodeURIComponent(status.trim())}`);

  const selectedDataset = (catalog?.datasets ?? []).find((ds) => ds.name === resource);
  const basePath = selectedDataset?.endpoint ?? `/api/v1/${resource}`;
  const builtPath = `${basePath}${queryParts.length ? `?${queryParts.join('&')}` : ''}`;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:4000';

  const fetchSnippet = `fetch("${origin}${builtPath}", {
  headers: {
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));`;

  async function handleRun(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResponseText(null);
    setResponseMeta(null);
    const started = performance.now();
    try {
      const res = await fetch(builtPath, {
        headers: apiKey.trim() ? { 'x-api-key': apiKey.trim() } : {},
      });
      const elapsed = Math.round(performance.now() - started);
      const body = await res.json().catch(() => ({}));
      setResponseMeta(`HTTP ${res.status} • ${elapsed} ms`);
      setResponseText(JSON.stringify(body, null, 2));
      onRequestCompleted?.();
    } catch (err) {
      setResponseMeta('Network Error');
      setResponseText(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0 text-xl font-bold">Live API Playground</h2>
        {!apiKey && (
          <Link
            to="/auth"
            className="inline-flex items-center rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold text-accent no-underline"
          >
            Need a free key? Sign up →
          </Link>
        )}
      </div>
      <p className="mt-1.5 text-sm text-muted">
        Test any mock endpoint with your free API key, pagination, search, sorting, field selection, or simulated delay/status.
      </p>

      <form onSubmit={handleRun} className="mt-4 grid gap-3.5">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          <div>
            <label htmlFor="exp-key" className="mb-1 block text-sm font-semibold">
              API Key (x-api-key)
            </label>
            <input
              id="exp-key"
              type="text"
              value={apiKey}
              onChange={(e) => onApiKeyChange(e.target.value)}
              placeholder="Paste your aph_live_... key"
              className={inputCls}
            />
          </div>

          <div>
            <label htmlFor="exp-resource" className="mb-1 block text-sm font-semibold">
              Dataset Resource
            </label>
            <select
              id="exp-resource"
              value={resource}
              onChange={(e) => setResource(e.target.value)}
              className={inputCls}
            >
              {(catalog?.groups?.length ? catalog.groups : [{ id: 'all', label: 'Datasets', description: '', datasets: catalog?.datasets ?? [] }]).map((group) => (
                <optgroup key={group.id} label={group.label}>
                  {group.datasets.map((ds) => (
                    <option key={ds.name} value={ds.name}>
                      {ds.endpoint} ({ds.count} items)
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          <div>
            <label htmlFor="exp-search" className="mb-1 block text-sm font-semibold">
              Search (?q=)
            </label>
            <input
              id="exp-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. keyboard"
              className={inputCls}
            />
          </div>

          <div>
            <label htmlFor="exp-fields" className="mb-1 block text-sm font-semibold">
              Fields (?fields=)
            </label>
            <input
              id="exp-fields"
              type="text"
              value={fields}
              onChange={(e) => setFields(e.target.value)}
              placeholder="e.g. id,title,price"
              className={inputCls}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="w-22">
            <label htmlFor="exp-page" className="mb-1 block text-xs text-muted">Page</label>
            <input id="exp-page" type="number" min={1} value={page} onChange={(e) => setPage(e.target.value)} className={inputCls} />
          </div>
          <div className="w-22">
            <label htmlFor="exp-limit" className="mb-1 block text-xs text-muted">Limit</label>
            <input id="exp-limit" type="number" min={1} max={100} value={limit} onChange={(e) => setLimit(e.target.value)} className={inputCls} />
          </div>
          <div className="min-w-36 flex-1">
            <label htmlFor="exp-sort" className="mb-1 block text-xs text-muted">Sort Field</label>
            <input id="exp-sort" type="text" value={sort} onChange={(e) => setSort(e.target.value)} placeholder="e.g. price" className={inputCls} />
          </div>
          <div className="w-28">
            <label htmlFor="exp-order" className="mb-1 block text-xs text-muted">Order</label>
            <select id="exp-order" value={order} onChange={(e) => setOrder(e.target.value as 'asc' | 'desc')} className={inputCls}>
              <option value="asc">asc</option>
              <option value="desc">desc</option>
            </select>
          </div>
          <div className="w-28">
            <label htmlFor="exp-delay" className="mb-1 block text-xs text-muted">Delay (ms)</label>
            <input id="exp-delay" type="number" min={0} max={5000} value={delay} onChange={(e) => setDelay(e.target.value)} placeholder="0" className={inputCls} />
          </div>
          <div className="w-28">
            <label htmlFor="exp-status" className="mb-1 block text-xs text-muted">Sim Status</label>
            <input id="exp-status" type="number" min={100} max={599} value={status} onChange={(e) => setStatus(e.target.value)} placeholder="200" className={inputCls} />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <code className="text-xs">GET {builtPath}</code>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-lg border border-transparent bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Sending...' : 'Send Request'}
          </button>
        </div>
      </form>

      <div className="mt-4">
        <span className="block text-xs text-muted">Copy &amp; paste in your frontend project:</span>
        <pre>{fetchSnippet}</pre>
      </div>

      {responseText !== null && (
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong>Response</strong>
            <span className="inline-flex items-center rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-accent">
              {responseMeta}
            </span>
          </div>
          <pre>{responseText}</pre>
        </div>
      )}
    </div>
  );
}
