import { useEffect, useId, useState, type FormEvent } from 'react';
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

type FinanceResource = 'invoices' | 'transactions' | 'jobs';
type FinanceAction = 'list' | 'byId' | 'random' | 'stats' | 'create';

const RESOURCE_OPTIONS: Array<{ value: FinanceResource; label: string }> = [
  { value: 'invoices', label: 'Invoices' },
  { value: 'transactions', label: 'Transactions' },
  { value: 'jobs', label: 'Tech Jobs' },
];

const SAMPLE_BODIES: Record<FinanceResource, string> = {
  invoices: JSON.stringify({ customer: 'Acme Corp', plan: 'pro', amount: 49, status: 'paid' }, null, 2),
  transactions: JSON.stringify({ type: 'credit', amount: 120.5, merchant: 'Stripe Payout', category: 'revenue' }, null, 2),
  jobs: JSON.stringify({ title: 'Senior TypeScript Engineer', company: 'APIHub', remote: true, salaryMin: 120000 }, null, 2),
};

export function FinancePlayground({ apiKey, initialResource, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [resource, setResource] = useState<FinanceResource>(
    RESOURCE_OPTIONS.some((o) => o.value === initialResource) ? (initialResource as FinanceResource) : 'invoices'
  );
  const [action, setAction] = useState<FinanceAction>('list');
  const [itemId, setItemId] = useState('1');
  const [search, setSearch] = useState('');
  const [invoiceStatus, setInvoiceStatus] = useState('');
  const [txType, setTxType] = useState('');
  const [amountGte, setAmountGte] = useState('');
  const [amountLte, setAmountLte] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [limit, setLimit] = useState('6');
  const [postBody, setPostBody] = useState(SAMPLE_BODIES.invoices);
  const [delay, setDelay] = useState('');
  const [simStatus, setSimStatus] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  useEffect(() => {
    if (initialResource && RESOURCE_OPTIONS.some((o) => o.value === initialResource)) {
      setResource(initialResource as FinanceResource);
    }
  }, [initialResource]);

  useEffect(() => {
    setPostBody(SAMPLE_BODIES[resource]);
  }, [resource]);

  const method = action === 'create' ? 'POST' : 'GET';
  let basePath = `/api/v1/finance/${resource}`;
  let qs = '';

  if (action === 'byId') {
    basePath = `/api/v1/finance/${resource}/${encodeURIComponent(itemId.trim() || '1')}`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'random') {
    basePath = `/api/v1/finance/${resource}/random`;
    qs = buildQueryString({ count: limit, delay, status: simStatus });
  } else if (action === 'stats') {
    basePath = `/api/v1/finance/${resource}/stats`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'create') {
    qs = buildQueryString({ delay, status: simStatus });
  } else {
    qs = buildQueryString({
      limit,
      q: search,
      status: resource === 'invoices' ? invoiceStatus || simStatus : simStatus,
      type: resource === 'transactions' ? txType : undefined,
      amount_gte: resource !== 'jobs' ? amountGte : undefined,
      amount_lte: resource !== 'jobs' ? amountLte : undefined,
      remote: resource === 'jobs' && remoteOnly ? 'true' : undefined,
      delay,
    });
  }

  const fullPath = `${basePath}${qs}`;
  const snippet =
    method === 'POST'
      ? `fetch("${getOrigin()}${fullPath}", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  },
  body: JSON.stringify(${postBody})
})
  .then(res => res.json())
  .then(data => console.log(data));`
      : `fetch("${getOrigin()}${fullPath}", {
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
      method,
      apiKey,
      jsonBody: method === 'POST' ? postBody : undefined,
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
            Finance &amp; Business Playground
          </h3>
          <p className="m-0 mt-0.5 text-xs text-muted">
            SaaS billing invoices, credit/debit ledger entries, and remote tech job listings on port 4003.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('transactions');
              setAction('list');
              setTxType('debit');
            }}
          >
            Debit Ledger
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('jobs');
              setAction('list');
              setRemoteOnly(true);
            }}
          >
            Remote Tech Jobs
          </button>
        </div>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Resource"
          name="finance-resource"
          value={resource}
          options={RESOURCE_OPTIONS}
          onChange={setResource}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          <div>
            <label htmlFor="fin-action" className="mb-1 block text-xs font-semibold text-muted">
              Operation
            </label>
            <select id="fin-action" name="action" value={action} onChange={(e) => setAction(e.target.value as FinanceAction)} className={selectCls}>
              <option value="list">List &amp; Filter (GET)</option>
              <option value="byId">Single Item by ID (GET)</option>
              <option value="random">Random Sample (GET)</option>
              <option value="stats">Dataset Stats (GET)</option>
              <option value="create">Simulate Create (POST)</option>
            </select>
          </div>

          {action === 'byId' && (
            <div>
              <label htmlFor="fin-id" className="mb-1 block text-xs font-semibold text-muted">
                Item ID
              </label>
              <input id="fin-id" name="id" type="text" inputMode="numeric" value={itemId} onChange={(e) => setItemId(e.target.value)} className={inputCls} />
            </div>
          )}

          {action === 'list' && (
            <>
              <div>
                <label htmlFor="fin-search" className="mb-1 block text-xs font-semibold text-muted">
                  Search (?q=)
                </label>
                <input
                  id="fin-search"
                  name="q"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="merchant, company, title..."
                  className={inputCls}
                />
              </div>

              {resource === 'invoices' && (
                <div>
                  <label htmlFor="fin-status" className="mb-1 block text-xs font-semibold text-muted">
                    Invoice Status (?status=)
                  </label>
                  <select id="fin-status" name="invoiceStatus" value={invoiceStatus} onChange={(e) => setInvoiceStatus(e.target.value)} className={selectCls}>
                    <option value="">All</option>
                    <option value="paid">paid</option>
                    <option value="pending">pending</option>
                    <option value="overdue">overdue</option>
                  </select>
                </div>
              )}

              {resource === 'transactions' && (
                <div>
                  <label htmlFor="fin-type" className="mb-1 block text-xs font-semibold text-muted">
                    Transaction Type (?type=)
                  </label>
                  <select id="fin-type" name="txType" value={txType} onChange={(e) => setTxType(e.target.value)} className={selectCls}>
                    <option value="">All</option>
                    <option value="credit">credit</option>
                    <option value="debit">debit</option>
                  </select>
                </div>
              )}

              {resource !== 'jobs' && (
                <>
                  <div>
                    <label htmlFor="fin-min" className="mb-1 block text-xs font-semibold text-muted">
                      Min Amount (?amount_gte=)
                    </label>
                    <input id="fin-min" name="amount_gte" type="number" value={amountGte} onChange={(e) => setAmountGte(e.target.value)} placeholder="0" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="fin-max" className="mb-1 block text-xs font-semibold text-muted">
                      Max Amount (?amount_lte=)
                    </label>
                    <input id="fin-max" name="amount_lte" type="number" value={amountLte} onChange={(e) => setAmountLte(e.target.value)} placeholder="1000" className={inputCls} />
                  </div>
                </>
              )}

              {resource === 'jobs' && (
                <div className="flex items-end pb-2">
                  <label htmlFor="fin-remote" className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium">
                    <input
                      id="fin-remote"
                      name="remote"
                      type="checkbox"
                      checked={remoteOnly}
                      onChange={(e) => setRemoteOnly(e.target.checked)}
                    />
                    <span>Remote positions only (?remote=true)</span>
                  </label>
                </div>
              )}
            </>
          )}

          {(action === 'list' || action === 'random') && (
            <div>
              <label htmlFor="fin-limit" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'random' ? 'Random Count' : 'Limit'}
              </label>
              <input id="fin-limit" name="limit" type="number" min={1} max={100} value={limit} onChange={(e) => setLimit(e.target.value)} className={inputCls} />
            </div>
          )}
        </div>

        {action === 'create' && (
          <div>
            <label htmlFor="fin-body" className="mb-1 block text-xs font-semibold text-muted">
              JSON Request Body
            </label>
            <textarea
              id="fin-body"
              name="body"
              rows={5}
              value={postBody}
              onChange={(e) => setPostBody(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg p-3 font-mono text-sm text-text"
            />
          </div>
        )}

        <SimulationDetails delay={delay} status={simStatus} onDelayChange={setDelay} onStatusChange={setSimStatus} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <code className="text-xs">
            {method} {fullPath}
          </code>
          <button type="submit" disabled={loading} className={buttonPrimaryCls}>
            {loading ? 'Sending...' : 'Send Finance Request'}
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

          if (resource === 'jobs') {
            return (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
                {items.map((job, idx) => (
                  <div key={String(job.id ?? idx)} className="rounded-xl border border-border bg-surface-muted/40 p-3.5 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <strong>{String(job.title ?? `Job #${job.id ?? idx + 1}`)}</strong>
                      {Boolean(job.remote) && (
                        <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                          Remote
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs text-muted">
                      {String(job.company ?? '')} {job.location ? `· ${String(job.location)}` : ''}
                    </div>
                    {'salary' in job && <div className="mt-1.5 text-xs font-semibold">{String(job.salary)}</div>}
                  </div>
                ))}
              </div>
            );
          }

          return (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-muted/50 text-xs uppercase text-muted">
                    <th className="px-3 py-2">ID</th>
                    <th className="px-3 py-2">{resource === 'invoices' ? 'Customer' : 'Merchant'}</th>
                    <th className="px-3 py-2">{resource === 'invoices' ? 'Status' : 'Type'}</th>
                    <th className="px-3 py-2">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((row, idx) => (
                    <tr key={String(row.id ?? idx)} className="border-b border-border">
                      <td className="px-3 py-2">#{String(row.id ?? idx + 1)}</td>
                      <td className="px-3 py-2">{String(row.customer ?? row.merchant ?? row.company ?? '-')}</td>
                      <td className="px-3 py-2">
                        <span className="rounded-full border border-border bg-surface-muted px-2 py-0.5 text-xs font-semibold">
                          {String(row.status ?? row.type ?? '-')}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-mono">${String(row.amount ?? '-')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }}
      />
    </div>
  );
}
