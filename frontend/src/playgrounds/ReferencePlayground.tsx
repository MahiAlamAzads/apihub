import { useId, useState, type FormEvent } from 'react';
import {
  RadioFieldset,
  ResponsePanel,
  SimulationDetails,
  SnippetPanel,
  StatsSummaryCard,
  buildQueryString,
  buttonPrimaryCls,
  buttonSecondaryCls,
  extractItems,
  getOrigin,
  inputCls,
  runGatewayRequest,
  selectCls,
  type PlaygroundProps,
  type RequestResult,
} from './shared';

type ReferenceAction = 'list' | 'byId' | 'random' | 'stats';

const ACTION_OPTIONS: Array<{ value: ReferenceAction; label: string }> = [
  { value: 'list', label: 'Search & Filter' },
  { value: 'byId', label: 'By Numeric ID' },
  { value: 'random', label: 'Random Countries' },
  { value: 'stats', label: 'Dataset Stats' },
];

export function ReferencePlayground({ apiKey, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [action, setAction] = useState<ReferenceAction>('list');
  const [itemId, setItemId] = useState('1');
  const [code, setCode] = useState('');
  const [region, setRegion] = useState('');
  const [search, setSearch] = useState('');
  const [fields, setFields] = useState('');
  const [limit, setLimit] = useState('8');
  const [delay, setDelay] = useState('');
  const [simStatus, setSimStatus] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  let basePath = '/api/v1/reference/countries';
  let qs = '';

  if (action === 'byId') {
    basePath = `/api/v1/reference/countries/${encodeURIComponent(itemId.trim() || '1')}`;
    qs = buildQueryString({ fields, delay, status: simStatus });
  } else if (action === 'random') {
    basePath = '/api/v1/reference/countries/random';
    qs = buildQueryString({ count: limit, delay, status: simStatus });
  } else if (action === 'stats') {
    basePath = '/api/v1/reference/countries/stats';
    qs = buildQueryString({ delay, status: simStatus });
  } else {
    qs = buildQueryString({
      limit,
      code: code.trim() ? code.trim().toUpperCase() : undefined,
      region,
      q: search,
      fields,
      delay,
      status: simStatus,
    });
  }

  const fullPath = `${basePath}${qs}`;
  const snippet = `fetch("${getOrigin()}${fullPath}", {
  headers: {
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));`;

  async function handleRun(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await runGatewayRequest({
      path: fullPath,
      method: 'GET',
      apiKey,
      onRequestCompleted,
    });
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id={headingId} className="m-0 text-lg font-bold">
            Reference &amp; Geo Playground (250 Countries)
          </h3>
          <p className="m-0 mt-0.5 text-xs text-muted">
            ISO codes, capitals, currencies, calling codes, and flags on port 4006.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setAction('list');
              setCode('BD');
              setRegion('');
              setSearch('');
            }}
          >
            Bangladesh (BD)
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setAction('list');
              setCode('');
              setRegion('Asia');
              setLimit('10');
            }}
          >
            Asia Region
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setAction('random');
              setLimit('3');
            }}
          >
            3 Random
          </button>
        </div>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Country Endpoint Mode"
          name="ref-action"
          value={action}
          options={ACTION_OPTIONS}
          onChange={setAction}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {action === 'byId' && (
            <div>
              <label htmlFor="ref-id" className="mb-1 block text-xs font-semibold text-muted">
                Country ID
              </label>
              <input id="ref-id" name="id" type="text" inputMode="numeric" value={itemId} onChange={(e) => setItemId(e.target.value)} className={inputCls} />
            </div>
          )}

          {action === 'list' && (
            <>
              <div>
                <label htmlFor="ref-code" className="mb-1 block text-xs font-semibold text-muted">
                  ISO Alpha-2 Code (?code=)
                </label>
                <input
                  id="ref-code"
                  name="code"
                  type="text"
                  maxLength={3}
                  autoCorrect="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="BD, US, JP..."
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="ref-region" className="mb-1 block text-xs font-semibold text-muted">
                  Region (?region=)
                </label>
                <select id="ref-region" name="region" value={region} onChange={(e) => setRegion(e.target.value)} className={selectCls}>
                  <option value="">All Regions</option>
                  <option value="Asia">Asia</option>
                  <option value="Europe">Europe</option>
                  <option value="Africa">Africa</option>
                  <option value="Americas">Americas</option>
                  <option value="Oceania">Oceania</option>
                </select>
              </div>

              <div>
                <label htmlFor="ref-search" className="mb-1 block text-xs font-semibold text-muted">
                  Search (?q=)
                </label>
                <input
                  id="ref-search"
                  name="q"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Dhaka, Dollar..."
                  className={inputCls}
                />
              </div>
            </>
          )}

          {(action === 'list' || action === 'byId') && (
            <div>
              <label htmlFor="ref-fields" className="mb-1 block text-xs font-semibold text-muted">
                Select Fields (?fields=)
              </label>
              <input
                id="ref-fields"
                name="fields"
                type="text"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={fields}
                onChange={(e) => setFields(e.target.value)}
                placeholder="name,code,capital,currency"
                className={inputCls}
              />
            </div>
          )}

          {(action === 'list' || action === 'random') && (
            <div>
              <label htmlFor="ref-limit" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'random' ? 'Random Count' : 'Limit'}
              </label>
              <input id="ref-limit" name="limit" type="number" min={1} max={100} value={limit} onChange={(e) => setLimit(e.target.value)} className={inputCls} />
            </div>
          )}
        </div>

        <SimulationDetails delay={delay} status={simStatus} onDelayChange={setDelay} onStatusChange={setSimStatus} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <code className="text-xs">GET {fullPath}</code>
          <button type="submit" disabled={loading} className={buttonPrimaryCls}>
            {loading ? 'Sending...' : 'Send Reference Request'}
          </button>
        </div>
      </form>

      <SnippetPanel snippet={snippet} />

      <ResponsePanel
        result={result}
        loading={loading}
        renderPreview={(data) => {
          if (action === 'stats') return <StatsSummaryCard data={data} />;
          const items = extractItems(data);
          if (!items.length) return null;
          return (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
              {items.map((country, idx) => {
                const currency = country.currency as { code?: string; name?: string; symbol?: string } | undefined;
                return (
                  <div key={String(country.code ?? country.id ?? idx)} className="rounded-xl border border-border bg-surface-muted/40 p-3.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <strong>{String(country.name ?? `Country #${idx + 1}`)}</strong>
                      {'code' in country && (
                        <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                          {String(country.code)}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 grid gap-0.5 text-xs text-muted">
                      {'capital' in country && <span>Capital: {String(country.capital || '-')}</span>}
                      {'region' in country && <span>Region: {String(country.region || '-')}</span>}
                      {'callingCode' in country && <span>Dial: {String(country.callingCode || '-')}</span>}
                      {currency?.code && (
                        <span>
                          Currency: {currency.code} {currency.symbol ? `(${currency.symbol})` : ''}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        }}
      />
    </div>
  );
}
