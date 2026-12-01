import { useEffect, useId, useState, type ReactNode } from 'react';
import type { CatalogResponse } from '../types';

export interface PlaygroundProps {
  apiKey: string;
  catalog: CatalogResponse | null;
  initialResource?: string;
  onRequestCompleted?: () => void;
}

export interface RequestResult {
  status: number;
  elapsedMs: number;
  upstreamService: string | null;
  data: unknown;
  rawText: string;
  error?: string;
}

export const inputCls =
  'w-full min-h-[44px] rounded-lg border border-border bg-bg px-3 py-2 text-base text-text';

export const selectCls =
  'w-full min-h-[44px] rounded-lg border border-border bg-bg px-3 py-2 text-base text-text';

export const buttonPrimaryCls =
  'inline-flex min-h-[44px] items-center justify-center rounded-lg border border-transparent bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast cursor-pointer disabled:opacity-60';

export const buttonSecondaryCls =
  'inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border bg-surface-muted px-3.5 py-2 text-sm font-semibold text-text cursor-pointer disabled:opacity-60';

export function getOrigin(): string {
  return 'http://localhost:4000';
}

export function buildQueryString(params: Record<string, string | undefined>): string {
  const parts: string[] = [];
  for (const [key, val] of Object.entries(params)) {
    const trimmed = val?.trim();
    if (trimmed) {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(trimmed)}`);
    }
  }
  return parts.length ? `?${parts.join('&')}` : '';
}

export async function runGatewayRequest(options: {
  path: string;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  apiKey: string;
  jsonBody?: unknown;
  formData?: FormData;
  onRequestCompleted?: () => void;
}): Promise<RequestResult> {
  const method = options.method ?? 'GET';
  const headers: Record<string, string> = {};
  if (options.apiKey.trim()) {
    headers['x-api-key'] = options.apiKey.trim();
  }

  let body: BodyInit | undefined;
  if (options.formData) {
    // Let the browser set multipart/form-data with boundary automatically
    body = options.formData;
  } else if (options.jsonBody !== undefined && method !== 'GET') {
    headers['content-type'] = 'application/json';
    body = typeof options.jsonBody === 'string' ? options.jsonBody : JSON.stringify(options.jsonBody);
  }

  const started = performance.now();
  try {
    const res = await fetch(options.path, { method, headers, body });
    const elapsedMs = Math.round(performance.now() - started);
    const rawText = await res.text();
    let data: unknown = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = rawText;
    }
    options.onRequestCompleted?.();
    return {
      status: res.status,
      elapsedMs,
      upstreamService: res.headers.get('x-upstream-service'),
      data,
      rawText,
    };
  } catch (err) {
    const elapsedMs = Math.round(performance.now() - started);
    const message = err instanceof Error ? err.message : 'Network error';
    return {
      status: 0,
      elapsedMs,
      upstreamService: null,
      data: null,
      rawText: message,
      error: message,
    };
  }
}

export function RadioFieldset<T extends string>(props: {
  legend: string;
  name: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (next: T) => void;
}) {
  const groupId = useId();
  return (
    <fieldset className="m-0 rounded-lg border border-border p-3">
      <legend className="px-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
        {props.legend}
      </legend>
      <div className="flex flex-wrap gap-3 pt-1">
        {props.options.map((opt) => {
          const id = `${groupId}-${opt.value}`;
          const checked = props.value === opt.value;
          return (
            <label
              key={opt.value}
              htmlFor={id}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-md border border-border bg-surface-muted px-2.5 py-1 text-sm font-medium text-text"
            >
              <input
                id={id}
                type="radio"
                name={`${props.name}-${groupId}`}
                value={opt.value}
                checked={checked}
                onChange={() => props.onChange(opt.value)}
              />
              <span>{opt.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function SimulationDetails(props: {
  delay: string;
  status: string;
  onDelayChange: (val: string) => void;
  onStatusChange: (val: string) => void;
}) {
  const delayId = useId();
  const statusId = useId();
  return (
    <details className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2">
      <summary className="cursor-pointer text-sm font-semibold text-text">
        Simulation options (?delay &amp; ?status)
      </summary>
      <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
        <div>
          <label htmlFor={delayId} className="mb-1 block text-xs font-semibold text-muted">
            Simulated Delay (ms, max 5000)
          </label>
          <input
            id={delayId}
            name="delay"
            type="number"
            min={0}
            max={5000}
            value={props.delay}
            onChange={(e) => props.onDelayChange(e.target.value)}
            placeholder="0"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={statusId} className="mb-1 block text-xs font-semibold text-muted">
            Simulated HTTP Status (100-599)
          </label>
          <input
            id={statusId}
            name="status"
            type="number"
            min={100}
            max={599}
            value={props.status}
            onChange={(e) => props.onStatusChange(e.target.value)}
            placeholder="200"
            className={inputCls}
          />
        </div>
      </div>
    </details>
  );
}

export function SnippetPanel({ snippet }: { snippet: string }) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('http://localhost:4000');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const displaySnippet = snippet.replaceAll('http://localhost:4000', origin);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(displaySnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-muted">Copy &amp; paste request snippet</span>
        <div className="flex items-center gap-2">
          <span role="status" aria-live="polite" className="text-xs text-accent">
            {copied ? 'Copied!' : ''}
          </span>
          <button type="button" onClick={handleCopy} className={buttonSecondaryCls}>
            Copy Snippet
          </button>
        </div>
      </div>
      <pre>{displaySnippet}</pre>
    </div>
  );
}

export function extractItems(data: unknown): Array<Record<string, unknown>> {
  if (!data || typeof data !== 'object') return [];
  const record = data as Record<string, unknown>;
  if (Array.isArray(record.data)) {
    return record.data.filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'));
  }
  if (record.data && typeof record.data === 'object') {
    return [record.data as Record<string, unknown>];
  }
  if ('id' in record) {
    return [record];
  }
  return [];
}

export function StatsSummaryCard({ data }: { data: unknown }) {
  if (!data || typeof data !== 'object') return null;
  const obj = data as Record<string, unknown>;
  if (typeof obj.total !== 'number' || !obj.numericStats || typeof obj.numericStats !== 'object') {
    return null;
  }
  const numericEntries = Object.entries(obj.numericStats as Record<string, { min?: number; max?: number; avg?: number }>);
  return (
    <div className="grid gap-3 rounded-xl border border-border bg-surface-muted/50 p-4">
      <div className="flex items-center justify-between">
        <strong>Dataset Stats ({String(obj.resource ?? 'resource')})</strong>
        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-semibold text-accent">
          Total: {obj.total}
        </span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        {numericEntries.map(([field, stats]) => (
          <div key={field} className="rounded-lg border border-border bg-surface p-3 text-sm">
            <div className="font-semibold">{field}</div>
            <div className="mt-1 text-xs text-muted">
              min: {stats.min ?? '-'} · avg: {stats.avg ?? '-'} · max: {stats.max ?? '-'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResponsePanel(props: {
  result: RequestResult | null;
  loading: boolean;
  renderPreview?: (data: unknown) => ReactNode;
}) {
  const [view, setView] = useState<'preview' | 'raw'>(props.renderPreview ? 'preview' : 'raw');

  if (props.loading) {
    return (
      <div role="status" aria-live="polite" className="mt-4 rounded-xl border border-border bg-surface-muted/40 p-4 text-sm text-muted">
        Sending request to microservice...
      </div>
    );
  }

  if (!props.result) return null;

  const { result } = props;
  const isOk = result.status >= 200 && result.status < 300;
  const formattedJson =
    typeof result.data === 'string' ? result.data : JSON.stringify(result.data, null, 2);
  const canPreview = Boolean(props.renderPreview) && isOk;
  const activeView = canPreview ? view : 'raw';

  return (
    <div className="mt-5 grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <strong>Response</strong>
          <span
            role="status"
            aria-live="polite"
            className={`inline-flex items-center rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-semibold ${
              isOk ? 'text-success' : 'text-danger'
            }`}
          >
            {result.error ? `Network Error (${result.elapsedMs} ms)` : `HTTP ${result.status} • ${result.elapsedMs} ms`}
          </span>
          {result.upstreamService && (
            <span className="inline-flex items-center rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-accent">
              upstream: {result.upstreamService}
            </span>
          )}
        </div>

        {canPreview && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={activeView === 'preview'}
              onClick={() => setView('preview')}
              className={activeView === 'preview' ? buttonPrimaryCls : buttonSecondaryCls}
            >
              Preview
            </button>
            <button
              type="button"
              aria-pressed={activeView === 'raw'}
              onClick={() => setView('raw')}
              className={activeView === 'raw' ? buttonPrimaryCls : buttonSecondaryCls}
            >
              Raw JSON
            </button>
          </div>
        )}
      </div>

      {activeView === 'preview' && props.renderPreview ? (
        <div className="grid gap-3">
          {props.renderPreview(result.data) ?? <pre>{formattedJson}</pre>}
        </div>
      ) : (
        <pre>{formattedJson}</pre>
      )}
    </div>
  );
}
