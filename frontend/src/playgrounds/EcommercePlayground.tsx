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

type EcommerceResource = 'products' | 'categories' | 'carts' | 'orders' | 'reviews';
type EcommerceAction = 'list' | 'byId' | 'random' | 'stats' | 'productReviews' | 'create';

const RESOURCE_OPTIONS: Array<{ value: EcommerceResource; label: string }> = [
  { value: 'products', label: 'Products' },
  { value: 'categories', label: 'Categories' },
  { value: 'carts', label: 'Carts' },
  { value: 'orders', label: 'Orders' },
  { value: 'reviews', label: 'Reviews' },
];

const SAMPLE_POST_BODIES: Record<EcommerceResource, string> = {
  products: JSON.stringify({ title: 'Mechanical Keyboard', category: 'electronics', price: 129.99, stock: 25 }, null, 2),
  categories: JSON.stringify({ name: 'Wearables', slug: 'wearables', featured: true }, null, 2),
  carts: JSON.stringify({ userId: 1, status: 'active', total: 149.5 }, null, 2),
  orders: JSON.stringify({ userId: 1, status: 'pending', paymentMethod: 'card', total: 199.99 }, null, 2),
  reviews: JSON.stringify({ productId: 1, userId: 1, rating: 5, comment: 'Great build quality!' }, null, 2),
};

export function EcommercePlayground({ apiKey, initialResource, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [resource, setResource] = useState<EcommerceResource>(
    RESOURCE_OPTIONS.some((o) => o.value === initialResource) ? (initialResource as EcommerceResource) : 'products'
  );
  const [action, setAction] = useState<EcommerceAction>('list');
  const [itemId, setItemId] = useState('1');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [priceGte, setPriceGte] = useState('');
  const [priceLte, setPriceLte] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [productIdFilter, setProductIdFilter] = useState('');
  const [sort, setSort] = useState('');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [limit, setLimit] = useState('6');
  const [page, setPage] = useState('1');
  const [postBody, setPostBody] = useState(SAMPLE_POST_BODIES.products);
  const [delay, setDelay] = useState('');
  const [simStatus, setSimStatus] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  useEffect(() => {
    if (initialResource && RESOURCE_OPTIONS.some((o) => o.value === initialResource)) {
      setResource(initialResource as EcommerceResource);
    }
  }, [initialResource]);

  useEffect(() => {
    setPostBody(SAMPLE_POST_BODIES[resource]);
  }, [resource]);

  const method = action === 'create' ? 'POST' : 'GET';
  let basePath = `/api/v1/ecommerce/${resource}`;
  let qs = '';

  if (action === 'byId') {
    basePath = `/api/v1/ecommerce/${resource}/${encodeURIComponent(itemId.trim() || '1')}`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'random') {
    basePath = `/api/v1/ecommerce/${resource}/random`;
    qs = buildQueryString({ count: limit, delay, status: simStatus });
  } else if (action === 'stats') {
    basePath = `/api/v1/ecommerce/${resource}/stats`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'productReviews') {
    basePath = `/api/v1/ecommerce/products/${encodeURIComponent(itemId.trim() || '1')}/reviews`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'create') {
    qs = buildQueryString({ delay, status: simStatus });
  } else {
    qs = buildQueryString({
      page,
      limit,
      q: search,
      category: resource === 'products' ? category : undefined,
      price_gte: resource === 'products' ? priceGte : undefined,
      price_lte: resource === 'products' ? priceLte : undefined,
      status: resource === 'carts' || resource === 'orders' ? statusFilter : undefined,
      productId: resource === 'reviews' ? productIdFilter : undefined,
      sort: sort || undefined,
      order: sort ? order : undefined,
      delay,
      status_sim: undefined,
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

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id={headingId} className="m-0 text-lg font-bold">
            E-Commerce Service Playground
          </h3>
          <p className="m-0 mt-0.5 text-xs text-muted">
            Storefront catalog, price ranges, orders, carts, and nested product reviews on port 4001.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('products');
              setAction('list');
              setCategory('electronics');
              setSort('price');
              setOrder('asc');
            }}
          >
            Electronics (Price ↑)
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setAction('productReviews');
              setItemId('1');
            }}
          >
            Product #1 Reviews
          </button>
        </div>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Resource"
          name="ecom-resource"
          value={resource}
          options={RESOURCE_OPTIONS}
          onChange={setResource}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          <div>
            <label htmlFor="ecom-action" className="mb-1 block text-xs font-semibold text-muted">
              Operation
            </label>
            <select
              id="ecom-action"
              name="action"
              value={action}
              onChange={(e) => setAction(e.target.value as EcommerceAction)}
              className={selectCls}
            >
              <option value="list">List &amp; Filter (GET)</option>
              <option value="byId">Single Item by ID (GET)</option>
              <option value="random">Random Sample (GET)</option>
              <option value="stats">Dataset Stats (GET)</option>
              <option value="productReviews">Nested Product Reviews (GET /products/:id/reviews)</option>
              <option value="create">Simulate Create (POST)</option>
            </select>
          </div>

          {(action === 'byId' || action === 'productReviews') && (
            <div>
              <label htmlFor="ecom-id" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'productReviews' ? 'Product ID' : 'Item ID'}
              </label>
              <input
                id="ecom-id"
                name="id"
                type="text"
                inputMode="numeric"
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                className={inputCls}
              />
            </div>
          )}

          {action === 'list' && (
            <>
              <div>
                <label htmlFor="ecom-search" className="mb-1 block text-xs font-semibold text-muted">
                  Search (?q=)
                </label>
                <input
                  id="ecom-search"
                  name="q"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="e.g. keyboard"
                  className={inputCls}
                />
              </div>

              {resource === 'products' && (
                <>
                  <div>
                    <label htmlFor="ecom-cat" className="mb-1 block text-xs font-semibold text-muted">
                      Category (?category=)
                    </label>
                    <input
                      id="ecom-cat"
                      name="category"
                      type="text"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="electronics, audio, accessories..."
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ecom-min-price" className="mb-1 block text-xs font-semibold text-muted">
                      Min Price (?price_gte=)
                    </label>
                    <input
                      id="ecom-min-price"
                      name="price_gte"
                      type="number"
                      min={0}
                      value={priceGte}
                      onChange={(e) => setPriceGte(e.target.value)}
                      placeholder="0"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ecom-max-price" className="mb-1 block text-xs font-semibold text-muted">
                      Max Price (?price_lte=)
                    </label>
                    <input
                      id="ecom-max-price"
                      name="price_lte"
                      type="number"
                      min={0}
                      value={priceLte}
                      onChange={(e) => setPriceLte(e.target.value)}
                      placeholder="500"
                      className={inputCls}
                    />
                  </div>
                </>
              )}

              {(resource === 'carts' || resource === 'orders') && (
                <div>
                  <label htmlFor="ecom-status" className="mb-1 block text-xs font-semibold text-muted">
                    Status (?status=)
                  </label>
                  <input
                    id="ecom-status"
                    name="status"
                    type="text"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    placeholder={resource === 'carts' ? 'active, checked_out' : 'delivered, pending'}
                    className={inputCls}
                  />
                </div>
              )}

              {resource === 'reviews' && (
                <div>
                  <label htmlFor="ecom-prod-filter" className="mb-1 block text-xs font-semibold text-muted">
                    Product ID (?productId=)
                  </label>
                  <input
                    id="ecom-prod-filter"
                    name="productId"
                    type="number"
                    min={1}
                    value={productIdFilter}
                    onChange={(e) => setProductIdFilter(e.target.value)}
                    placeholder="1"
                    className={inputCls}
                  />
                </div>
              )}

              <div>
                <label htmlFor="ecom-sort" className="mb-1 block text-xs font-semibold text-muted">
                  Sort Field (?sort=)
                </label>
                <input
                  id="ecom-sort"
                  name="sort"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  placeholder="price, rating, stock"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="ecom-order" className="mb-1 block text-xs font-semibold text-muted">
                  Order (?order=)
                </label>
                <select
                  id="ecom-order"
                  name="order"
                  value={order}
                  onChange={(e) => setOrder(e.target.value as 'asc' | 'desc')}
                  className={selectCls}
                >
                  <option value="asc">asc</option>
                  <option value="desc">desc</option>
                </select>
              </div>
            </>
          )}

          {(action === 'list' || action === 'random') && (
            <>
              {action === 'list' && (
                <div>
                  <label htmlFor="ecom-page" className="mb-1 block text-xs font-semibold text-muted">
                    Page
                  </label>
                  <input id="ecom-page" name="page" type="number" min={1} value={page} onChange={(e) => setPage(e.target.value)} className={inputCls} />
                </div>
              )}
              <div>
                <label htmlFor="ecom-limit" className="mb-1 block text-xs font-semibold text-muted">
                  {action === 'random' ? 'Random Count' : 'Limit'}
                </label>
                <input id="ecom-limit" name="limit" type="number" min={1} max={100} value={limit} onChange={(e) => setLimit(e.target.value)} className={inputCls} />
              </div>
            </>
          )}
        </div>

        {action === 'create' && (
          <div>
            <label htmlFor="ecom-body" className="mb-1 block text-xs font-semibold text-muted">
              JSON Request Body
            </label>
            <textarea
              id="ecom-body"
              name="body"
              rows={5}
              value={postBody}
              onChange={(e) => setPostBody(e.target.value)}
              className="w-full rounded-lg border border-border bg-bg p-3 font-mono text-sm text-text"
            />
          </div>
        )}

        <SimulationDetails
          delay={delay}
          status={simStatus}
          onDelayChange={setDelay}
          onStatusChange={setSimStatus}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <code className="text-xs">
            {method} {fullPath}
          </code>
          <button type="submit" disabled={loading} className={buttonPrimaryCls}>
            {loading ? 'Sending...' : 'Send E-Commerce Request'}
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
              {items.map((item, idx) => (
                <div key={String(item.id ?? idx)} className="rounded-xl border border-border bg-surface-muted/40 p-3.5 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <strong>{String(item.title ?? item.name ?? `${resource} #${item.id ?? idx + 1}`)}</strong>
                    {typeof item.price === 'number' && (
                      <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                        ${item.price}
                      </span>
                    )}
                    {typeof item.total === 'number' && !('price' in item) && (
                      <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                        ${item.total}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-xs text-muted">
                    {'category' in item && <span>{String(item.category)}</span>}
                    {'rating' in item && <span>★ {String(item.rating)}</span>}
                    {'stock' in item && <span>stock: {String(item.stock)}</span>}
                    {'status' in item && <span>status: {String(item.status)}</span>}
                    {'slug' in item && <span>/{String(item.slug)}</span>}
                  </div>
                  {'comment' in item && <p className="mt-2 mb-0 text-xs text-muted">{String(item.comment)}</p>}
                </div>
              ))}
            </div>
          );
        }}
      />
    </div>
  );
}
