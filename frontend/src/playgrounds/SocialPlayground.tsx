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

type SocialResource = 'users' | 'posts' | 'comments' | 'notifications';
type SocialAction = 'list' | 'byId' | 'random' | 'stats' | 'userPosts' | 'userNotifications' | 'postComments' | 'create';

const RESOURCE_OPTIONS: Array<{ value: SocialResource; label: string }> = [
  { value: 'users', label: 'Users' },
  { value: 'posts', label: 'Posts' },
  { value: 'comments', label: 'Comments' },
  { value: 'notifications', label: 'Notifications' },
];

const SAMPLE_BODIES: Record<SocialResource, string> = {
  users: JSON.stringify({ name: 'Amina Rahman', role: 'developer', location: 'Dhaka', active: true }, null, 2),
  posts: JSON.stringify({ userId: 1, title: 'Scaling Microservices', published: true, tags: ['node', 'http'] }, null, 2),
  comments: JSON.stringify({ postId: 1, userId: 2, body: 'Super clean breakdown!' }, null, 2),
  notifications: JSON.stringify({ userId: 1, type: 'mention', message: 'Someone mentioned you', read: false }, null, 2),
};

export function SocialPlayground({ apiKey, initialResource, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [resource, setResource] = useState<SocialResource>(
    RESOURCE_OPTIONS.some((o) => o.value === initialResource) ? (initialResource as SocialResource) : 'users'
  );
  const [action, setAction] = useState<SocialAction>('list');
  const [targetId, setTargetId] = useState('1');
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [published, setPublished] = useState('all');
  const [readFilter, setReadFilter] = useState('all');
  const [sort, setSort] = useState('');
  const [limit, setLimit] = useState('6');
  const [postBody, setPostBody] = useState(SAMPLE_BODIES.users);
  const [delay, setDelay] = useState('');
  const [simStatus, setSimStatus] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  useEffect(() => {
    if (initialResource && RESOURCE_OPTIONS.some((o) => o.value === initialResource)) {
      setResource(initialResource as SocialResource);
    }
  }, [initialResource]);

  useEffect(() => {
    setPostBody(SAMPLE_BODIES[resource]);
  }, [resource]);

  const method = action === 'create' ? 'POST' : 'GET';
  let basePath = `/api/v1/social/${resource}`;
  let qs = '';

  const idSafe = encodeURIComponent(targetId.trim() || '1');
  if (action === 'byId') {
    basePath = `/api/v1/social/${resource}/${idSafe}`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'random') {
    basePath = `/api/v1/social/${resource}/random`;
    qs = buildQueryString({ count: limit, delay, status: simStatus });
  } else if (action === 'stats') {
    basePath = `/api/v1/social/${resource}/stats`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'userPosts') {
    basePath = `/api/v1/social/users/${idSafe}/posts`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'userNotifications') {
    basePath = `/api/v1/social/users/${idSafe}/notifications`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'postComments') {
    basePath = `/api/v1/social/posts/${idSafe}/comments`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'create') {
    qs = buildQueryString({ delay, status: simStatus });
  } else {
    qs = buildQueryString({
      limit,
      q: search,
      role: resource === 'users' ? role : undefined,
      published: resource === 'posts' && published !== 'all' ? published : undefined,
      read: resource === 'notifications' && readFilter !== 'all' ? readFilter : undefined,
      sort: sort || undefined,
      order: sort ? 'desc' : undefined,
      delay,
      ...(simStatus.trim() ? { status: simStatus } : {}),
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

  const needsId = ['byId', 'userPosts', 'userNotifications', 'postComments'].includes(action);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id={headingId} className="m-0 text-lg font-bold">
            Social &amp; Content Playground
          </h3>
          <p className="m-0 mt-0.5 text-xs text-muted">
            Developer profiles, posts, threaded comments, and nested social-graph routes on port 4002.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setAction('userPosts');
              setTargetId('1');
            }}
          >
            User #1 Posts
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setAction('postComments');
              setTargetId('1');
            }}
          >
            Post #1 Comments
          </button>
        </div>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Resource"
          name="social-resource"
          value={resource}
          options={RESOURCE_OPTIONS}
          onChange={setResource}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          <div>
            <label htmlFor="social-action" className="mb-1 block text-xs font-semibold text-muted">
              Operation
            </label>
            <select
              id="social-action"
              name="action"
              value={action}
              onChange={(e) => setAction(e.target.value as SocialAction)}
              className={selectCls}
            >
              <option value="list">List &amp; Filter (GET)</option>
              <option value="byId">Single Item by ID (GET)</option>
              <option value="random">Random Sample (GET)</option>
              <option value="stats">Dataset Stats (GET)</option>
              <option value="userPosts">Nested: /users/:id/posts</option>
              <option value="userNotifications">Nested: /users/:id/notifications</option>
              <option value="postComments">Nested: /posts/:id/comments</option>
              <option value="create">Simulate Create (POST)</option>
            </select>
          </div>

          {needsId && (
            <div>
              <label htmlFor="social-id" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'postComments' ? 'Post ID' : action.startsWith('user') ? 'User ID' : 'Item ID'}
              </label>
              <input
                id="social-id"
                name="id"
                type="text"
                inputMode="numeric"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className={inputCls}
              />
            </div>
          )}

          {action === 'list' && (
            <>
              <div>
                <label htmlFor="social-search" className="mb-1 block text-xs font-semibold text-muted">
                  Search (?q=)
                </label>
                <input
                  id="social-search"
                  name="q"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="name, title, tag..."
                  className={inputCls}
                />
              </div>

              {resource === 'users' && (
                <div>
                  <label htmlFor="social-role" className="mb-1 block text-xs font-semibold text-muted">
                    Role (?role=)
                  </label>
                  <input
                    id="social-role"
                    name="role"
                    type="text"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="developer, designer, admin"
                    className={inputCls}
                  />
                </div>
              )}

              {resource === 'posts' && (
                <>
                  <div>
                    <label htmlFor="social-pub" className="mb-1 block text-xs font-semibold text-muted">
                      Published (?published=)
                    </label>
                    <select id="social-pub" name="published" value={published} onChange={(e) => setPublished(e.target.value)} className={selectCls}>
                      <option value="all">All</option>
                      <option value="true">Published only</option>
                      <option value="false">Drafts only</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="social-sort" className="mb-1 block text-xs font-semibold text-muted">
                      Sort By (Desc)
                    </label>
                    <select id="social-sort" name="sort" value={sort} onChange={(e) => setSort(e.target.value)} className={selectCls}>
                      <option value="">Default</option>
                      <option value="reactions">reactions</option>
                      <option value="views">views</option>
                    </select>
                  </div>
                </>
              )}

              {resource === 'notifications' && (
                <div>
                  <label htmlFor="social-read" className="mb-1 block text-xs font-semibold text-muted">
                    Read State (?read=)
                  </label>
                  <select id="social-read" name="read" value={readFilter} onChange={(e) => setReadFilter(e.target.value)} className={selectCls}>
                    <option value="all">All</option>
                    <option value="false">Unread only</option>
                    <option value="true">Read only</option>
                  </select>
                </div>
              )}
            </>
          )}

          {(action === 'list' || action === 'random') && (
            <div>
              <label htmlFor="social-limit" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'random' ? 'Random Count' : 'Limit'}
              </label>
              <input id="social-limit" name="limit" type="number" min={1} max={100} value={limit} onChange={(e) => setLimit(e.target.value)} className={inputCls} />
            </div>
          )}
        </div>

        {action === 'create' && (
          <div>
            <label htmlFor="social-body" className="mb-1 block text-xs font-semibold text-muted">
              JSON Request Body
            </label>
            <textarea
              id="social-body"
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
            {loading ? 'Sending...' : 'Send Social Request'}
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
            <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3">
              {items.map((item, idx) => (
                <div key={String(item.id ?? idx)} className="rounded-xl border border-border bg-surface-muted/40 p-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <strong>{String(item.name ?? item.title ?? item.type ?? `Item #${item.id ?? idx + 1}`)}</strong>
                    {'role' in item && (
                      <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                        {String(item.role)}
                      </span>
                    )}
                    {'read' in item && (
                      <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                        {item.read ? 'Read' : 'Unread'}
                      </span>
                    )}
                  </div>
                  {'email' in item && <div className="mt-1 text-xs text-muted">{String(item.email)}</div>}
                  {'body' in item && <p className="mt-1.5 mb-0 text-xs text-muted">{String(item.body)}</p>}
                  {'message' in item && <p className="mt-1.5 mb-0 text-xs text-muted">{String(item.message)}</p>}
                  {'reactions' in item && (
                    <div className="mt-2 flex gap-3 text-xs text-muted">
                      <span>♥ {String(item.reactions)}</span>
                      {'views' in item && <span>views: {String(item.views)}</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        }}
      />
    </div>
  );
}
