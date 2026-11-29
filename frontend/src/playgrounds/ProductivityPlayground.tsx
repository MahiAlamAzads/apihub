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

type ProductivityResource = 'todos' | 'events';
type ProductivityAction = 'list' | 'byId' | 'random' | 'stats' | 'create' | 'patch';

const RESOURCE_OPTIONS: Array<{ value: ProductivityResource; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'events', label: 'Events' },
];

const SAMPLE_POST_BODIES: Record<ProductivityResource, string> = {
  todos: JSON.stringify({ todo: 'Ship microservice playgrounds', completed: false, priority: 'high' }, null, 2),
  events: JSON.stringify({ title: 'APIHub Community Meetup', online: true, capacity: 150 }, null, 2),
};

export function ProductivityPlayground({ apiKey, initialResource, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [resource, setResource] = useState<ProductivityResource>(
    initialResource === 'events' ? 'events' : 'todos'
  );
  const [action, setAction] = useState<ProductivityAction>('list');
  const [itemId, setItemId] = useState('1');
  const [search, setSearch] = useState('');
  const [completed, setCompleted] = useState('all');
  const [priority, setPriority] = useState('all');
  const [online, setOnline] = useState('all');
  const [limit, setLimit] = useState('8');
  const [jsonBody, setJsonBody] = useState(SAMPLE_POST_BODIES.todos);
  const [delay, setDelay] = useState('');
  const [simStatus, setSimStatus] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  useEffect(() => {
    if (initialResource === 'todos' || initialResource === 'events') {
      setResource(initialResource);
    }
  }, [initialResource]);

  useEffect(() => {
    if (action === 'patch') {
      setJsonBody(
        resource === 'todos'
          ? JSON.stringify({ completed: true }, null, 2)
          : JSON.stringify({ capacity: 200 }, null, 2)
      );
    } else {
      setJsonBody(SAMPLE_POST_BODIES[resource]);
    }
  }, [resource, action]);

  const method = action === 'create' ? 'POST' : action === 'patch' ? 'PATCH' : 'GET';
  let basePath = `/api/v1/productivity/${resource}`;
  let qs = '';

  if (action === 'byId' || action === 'patch') {
    basePath = `/api/v1/productivity/${resource}/${encodeURIComponent(itemId.trim() || '1')}`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'random') {
    basePath = `/api/v1/productivity/${resource}/random`;
    qs = buildQueryString({ count: limit, delay, status: simStatus });
  } else if (action === 'stats') {
    basePath = `/api/v1/productivity/${resource}/stats`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'create') {
    qs = buildQueryString({ delay, status: simStatus });
  } else {
    qs = buildQueryString({
      limit,
      q: search,
      completed: resource === 'todos' && completed !== 'all' ? completed : undefined,
      priority: resource === 'todos' && priority !== 'all' ? priority : undefined,
      online: resource === 'events' && online !== 'all' ? online : undefined,
      delay,
      ...(simStatus.trim() ? { status: simStatus } : {}),
    });
  }

  const fullPath = `${basePath}${qs}`;
  const hasJsonBody = method === 'POST' || method === 'PATCH';
  const snippet = hasJsonBody
    ? `fetch("${getOrigin()}${fullPath}", {
  method: "${method}",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  },
  body: JSON.stringify(${jsonBody})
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
      jsonBody: hasJsonBody ? jsonBody : undefined,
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
            Productivity &amp; Events Playground
          </h3>
          <p className="m-0 mt-0.5 text-xs text-muted">
            Task checklists, priorities, online conferences, and simulated PATCH/POST mutations on port 4004.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('todos');
              setAction('list');
              setCompleted('false');
              setPriority('high');
            }}
          >
            Open High-Priority Todos
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('events');
              setAction('list');
              setOnline('true');
            }}
          >
            Online Events
          </button>
        </div>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Resource"
          name="prod-resource"
          value={resource}
          options={RESOURCE_OPTIONS}
          onChange={setResource}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          <div>
            <label htmlFor="prod-action" className="mb-1 block text-xs font-semibold text-muted">
              Operation
            </label>
            <select id="prod-action" name="action" value={action} onChange={(e) => setAction(e.target.value as ProductivityAction)} className={selectCls}>
              <option value="list">List &amp; Filter (GET)</option>
              <option value="byId">Single Item by ID (GET)</option>
              <option value="random">Random Sample (GET)</option>
              <option value="stats">Dataset Stats (GET)</option>
              <option value="create">Simulate Create (POST)</option>
              <option value="patch">Simulate Update (PATCH /:id)</option>
            </select>
          </div>

          {(action === 'byId' || action === 'patch') && (
            <div>
              <label htmlFor="prod-id" className="mb-1 block text-xs font-semibold text-muted">
                Item ID
              </label>
              <input id="prod-id" name="id" type="text" inputMode="numeric" value={itemId} onChange={(e) => setItemId(e.target.value)} className={inputCls} />
            </div>
          )}

          {action === 'list' && (
            <>
              <div>
                <label htmlFor="prod-search" className="mb-1 block text-xs font-semibold text-muted">
                  Search (?q=)
                </label>
                <input
                  id="prod-search"
                  name="q"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="keyword..."
                  className={inputCls}
                />
              </div>

              {resource === 'todos' ? (
                <>
                  <div>
                    <label htmlFor="prod-completed" className="mb-1 block text-xs font-semibold text-muted">
                      Completed (?completed=)
                    </label>
                    <select id="prod-completed" name="completed" value={completed} onChange={(e) => setCompleted(e.target.value)} className={selectCls}>
                      <option value="all">All</option>
                      <option value="false">Pending (false)</option>
                      <option value="true">Completed (true)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="prod-priority" className="mb-1 block text-xs font-semibold text-muted">
                      Priority (?priority=)
                    </label>
                    <select id="prod-priority" name="priority" value={priority} onChange={(e) => setPriority(e.target.value)} className={selectCls}>
                      <option value="all">All</option>
                      <option value="high">high</option>
                      <option value="medium">medium</option>
                      <option value="low">low</option>
                    </select>
                  </div>
                </>
              ) : (
                <div>
                  <label htmlFor="prod-online" className="mb-1 block text-xs font-semibold text-muted">
                    Format (?online=)
                  </label>
                  <select id="prod-online" name="online" value={online} onChange={(e) => setOnline(e.target.value)} className={selectCls}>
                    <option value="all">All</option>
                    <option value="true">Online only</option>
                    <option value="false">In-person only</option>
                  </select>
                </div>
              )}
            </>
          )}

          {(action === 'list' || action === 'random') && (
            <div>
              <label htmlFor="prod-limit" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'random' ? 'Random Count' : 'Limit'}
              </label>
              <input id="prod-limit" name="limit" type="number" min={1} max={100} value={limit} onChange={(e) => setLimit(e.target.value)} className={inputCls} />
            </div>
          )}
        </div>

        {hasJsonBody && (
          <div>
            <label htmlFor="prod-body" className="mb-1 block text-xs font-semibold text-muted">
              JSON Request Body ({method})
            </label>
            <textarea
              id="prod-body"
              name="body"
              rows={4}
              value={jsonBody}
              onChange={(e) => setJsonBody(e.target.value)}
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
            {loading ? 'Sending...' : 'Send Productivity Request'}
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
            <div className="grid gap-2.5">
              {items.map((item, idx) => (
                <div key={String(item.id ?? idx)} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/40 px-4 py-3 text-sm">
                  <div>
                    <span className="mr-2 font-mono text-xs text-muted">#{String(item.id ?? idx + 1)}</span>
                    <strong>{String(item.todo ?? item.title ?? `Item #${item.id ?? idx + 1}`)}</strong>
                    {'dueDate' in item && <span className="ml-2 text-xs text-muted">due {String(item.dueDate)}</span>}
                    {'date' in item && <span className="ml-2 text-xs text-muted">{String(item.date)}</span>}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {'priority' in item && (
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-semibold">
                        {String(item.priority)}
                      </span>
                    )}
                    {'completed' in item && (
                      <span className={`rounded-full border border-border bg-surface px-2.5 py-0.5 font-semibold ${item.completed ? 'text-success' : 'text-accent'}`}>
                        {item.completed ? 'Done' : 'Pending'}
                      </span>
                    )}
                    {'online' in item && (
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-semibold text-accent">
                        {item.online ? 'Online' : 'In-Person'}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        }}
      />
    </div>
  );
}
