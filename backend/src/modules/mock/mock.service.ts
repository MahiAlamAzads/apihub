import type { Request } from 'express';
import { DATASETS, DATASET_CATALOG, DATASET_GROUPS } from './mock.data.js';
import { AppError } from '../../errors/AppError.js';

const RESERVED_QUERY_KEYS = new Set([
  'page',
  'limit',
  'skip',
  'count',
  'q',
  'search',
  'sort',
  'sortBy',
  'order',
  'fields',
  'delay',
  'status',
  'apiKey',
  'api_key',
]);

const MAX_DELAY_MS = 5000;

export function getCatalogData() {
  return {
    datasets: DATASET_CATALOG,
    groups: DATASET_GROUPS,
    extraRoutes: [
      { method: 'GET', path: '/api/v1/:resource/random', description: 'Return 1 (or ?count=N) random items from a dataset' },
      { method: 'GET', path: '/api/v1/:resource/stats', description: 'Return item count and numeric field min/max/avg stats' },
      { method: 'GET', path: '/api/v1/posts/:id/comments', description: 'Comments belonging to a post' },
      { method: 'GET', path: '/api/v1/products/:id/reviews', description: 'Reviews belonging to a product' },
      { method: 'GET', path: '/api/v1/users/:id/posts|todos|carts|orders|notifications|invoices|transactions', description: 'Nested user-owned resources' },
      { method: 'POST', path: '/api/v1/auth/mock-login', description: 'Simulated login returning a demo JWT and user profile' },
      { method: 'ANY', path: '/api/v1/echo', description: 'Echo back HTTP method, query params, and JSON body' },
    ],
    queryParams: [
      { name: 'page', example: '?page=2&limit=5', description: 'Page number for offset pagination' },
      { name: 'limit', example: '?limit=10', description: 'Items per page (default 10, max 100)' },
      { name: 'q / search', example: '?q=keyboard', description: 'Full-text search across string fields' },
      { name: '<field>', example: '?category=electronics', description: 'Exact match filter on any field' },
      { name: '<field>_gte / _lte', example: '?price_gte=50&price_lte=200', description: 'Numeric range filtering' },
      { name: 'sort & order', example: '?sort=price&order=desc', description: 'Sort ascending or descending' },
      { name: 'fields', example: '?fields=id,title,price', description: 'Return only selected fields' },
      { name: 'delay', example: '?delay=1200', description: 'Simulate network latency in ms (max 5000)' },
      { name: 'status', example: '?status=500', description: 'Simulate any HTTP status code for error testing' },
    ],
  };
}

export async function getSimulatedOutcome(query: Request['query']): Promise<{
  status: number;
  body: Record<string, unknown>;
} | null> {
  const rawDelay = Number(query.delay);
  if (Number.isFinite(rawDelay) && rawDelay > 0) {
    const ms = Math.min(Math.floor(rawDelay), MAX_DELAY_MS);
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  const rawStatus = Number(query.status);
  if (Number.isInteger(rawStatus) && rawStatus >= 100 && rawStatus <= 599 && rawStatus !== 200) {
    return {
      status: rawStatus,
      body: {
        simulatedStatus: rawStatus,
        message: `Simulated HTTP ${rawStatus} response from APIHub`,
        timestamp: new Date().toISOString(),
      },
    };
  }

  return null;
}

function getDatasetOrThrow(resource: string): Record<string, unknown>[] {
  const dataset = DATASETS[resource];
  if (!dataset) {
    throw new AppError(
      404,
      'Resource Not Found',
      `Unknown mock resource "${resource}". Available resources: ${Object.keys(DATASETS).join(', ')}.`
    );
  }
  return dataset;
}

function matchesFilterValue(itemValue: unknown, rawQueryValue: string): boolean {
  if (itemValue === undefined || itemValue === null) return false;
  if (typeof itemValue === 'boolean') {
    return String(itemValue) === rawQueryValue.toLowerCase();
  }
  if (typeof itemValue === 'number') {
    const num = Number(rawQueryValue);
    return Number.isFinite(num) && itemValue === num;
  }
  if (Array.isArray(itemValue)) {
    return itemValue.some((entry) => String(entry).toLowerCase() === rawQueryValue.toLowerCase());
  }
  return String(itemValue).toLowerCase() === rawQueryValue.toLowerCase();
}

function applyFilters(
  items: Record<string, unknown>[],
  query: Request['query']
): Record<string, unknown>[] {
  let result = [...items];

  const searchTerm = (query.q ?? query.search) as string | undefined;
  if (typeof searchTerm === 'string' && searchTerm.trim()) {
    const needle = searchTerm.trim().toLowerCase();
    result = result.filter((item) =>
      Object.values(item).some((val) => {
        if (typeof val === 'string') return val.toLowerCase().includes(needle);
        if (Array.isArray(val)) return val.some((v) => String(v).toLowerCase().includes(needle));
        return false;
      })
    );
  }

  for (const [key, value] of Object.entries(query)) {
    if (RESERVED_QUERY_KEYS.has(key) || typeof value !== 'string' || !value.trim()) continue;

    if (key.endsWith('_gte')) {
      const field = key.slice(0, -4);
      const min = Number(value);
      if (Number.isFinite(min)) {
        result = result.filter((item) => typeof item[field] === 'number' && (item[field] as number) >= min);
      }
      continue;
    }

    if (key.endsWith('_lte')) {
      const field = key.slice(0, -4);
      const max = Number(value);
      if (Number.isFinite(max)) {
        result = result.filter((item) => typeof item[field] === 'number' && (item[field] as number) <= max);
      }
      continue;
    }

    result = result.filter((item) => matchesFilterValue(item[key], value.trim()));
  }

  return result;
}

function applySort(
  items: Record<string, unknown>[],
  query: Request['query']
): Record<string, unknown>[] {
  const sortField = (query.sort ?? query.sortBy) as string | undefined;
  if (typeof sortField !== 'string' || !sortField.trim()) return items;

  const order = String(query.order ?? 'asc').toLowerCase() === 'desc' ? -1 : 1;
  return [...items].sort((a, b) => {
    const av = a[sortField];
    const bv = b[sortField];
    if (av === bv) return 0;
    if (av === undefined || av === null) return 1;
    if (bv === undefined || bv === null) return -1;
    if (typeof av === 'number' && typeof bv === 'number') {
      return (av - bv) * order;
    }
    return String(av).localeCompare(String(bv)) * order;
  });
}

function projectFields(
  items: Record<string, unknown>[],
  fieldsParam: unknown
): Record<string, unknown>[] {
  if (typeof fieldsParam !== 'string' || !fieldsParam.trim()) return items;
  const fields = fieldsParam
    .split(',')
    .map((f) => f.trim())
    .filter(Boolean);
  if (fields.length === 0) return items;

  return items.map((item) => {
    const projected: Record<string, unknown> = {};
    for (const field of fields) {
      if (field in item) projected[field] = item[field];
    }
    return projected;
  });
}

export function getPostComments(postId: number) {
  const items = DATASETS.comments.filter((c) => c.postId === postId);
  return {
    data: items,
    meta: { resource: 'comments', postId, total: items.length },
  };
}

export function getProductReviews(productId: number) {
  const items = DATASETS.reviews.filter((r) => r.productId === productId);
  return {
    data: items,
    meta: { resource: 'reviews', productId, total: items.length },
  };
}

const USER_SUBRESOURCES = new Set([
  'posts',
  'todos',
  'carts',
  'orders',
  'notifications',
  'invoices',
  'transactions',
]);

export function getUserSubresource(userId: number, subresource: string) {
  if (!USER_SUBRESOURCES.has(subresource)) {
    throw new AppError(
      404,
      'Resource Not Found',
      `Unknown user sub-resource "${subresource}". Supported: ${[...USER_SUBRESOURCES].join(', ')}.`
    );
  }
  const dataset = getDatasetOrThrow(subresource);
  const items = dataset.filter((entry) => entry.userId === userId);
  return {
    data: items,
    meta: { resource: subresource, userId, total: items.length },
  };
}

export function getRandomResourceItems(resource: string, query: Request['query']) {
  const dataset = getDatasetOrThrow(resource);
  const filtered = applyFilters(dataset, query);
  if (filtered.length === 0) {
    throw new AppError(404, 'Not Found', `No matching items found in "${resource}".`);
  }

  const rawCount = Number(query.count);
  const count = Number.isFinite(rawCount) && rawCount >= 1
    ? Math.min(Math.floor(rawCount), filtered.length)
    : 1;

  const shuffled = [...filtered].sort(() => Math.random() - 0.5).slice(0, count);
  return count === 1
    ? { data: shuffled[0] }
    : { data: shuffled, meta: { resource, count: shuffled.length } };
}

export function getOpenApiSpec(serverUrl: string) {
  const paths: Record<string, unknown> = {
    '/health': {
      get: { summary: 'Health check', responses: { '200': { description: 'Service status' } } },
    },
    '/api/catalog': {
      get: { summary: 'List all mock datasets and query parameters', responses: { '200': { description: 'Catalog' } } },
    },
    '/api/v1/echo': {
      get: { summary: 'Echo request details', security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Echoed request' } } },
      post: { summary: 'Echo POST body and query', security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Echoed request' } } },
    },
    '/api/v1/auth/mock-login': {
      post: { summary: 'Simulated login returning a mock JWT', security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Mock auth token' } } },
    },
  };

  for (const ds of DATASET_CATALOG) {
    paths[ds.endpoint] = {
      get: {
        summary: `List ${ds.label}`,
        description: ds.description,
        security: [{ ApiKeyAuth: [] }],
        responses: { '200': { description: `Paginated ${ds.label}` } },
      },
      post: {
        summary: `Simulate creating a ${ds.name} item`,
        security: [{ ApiKeyAuth: [] }],
        responses: { '201': { description: 'Simulated created item' } },
      },
    };
    paths[`${ds.endpoint}/random`] = {
      get: {
        summary: `Get random ${ds.label} item(s)`,
        security: [{ ApiKeyAuth: [] }],
        responses: { '200': { description: 'Random item(s)' } },
      },
    };
    paths[`${ds.endpoint}/stats`] = {
      get: {
        summary: `Get summary stats for ${ds.label}`,
        security: [{ ApiKeyAuth: [] }],
        responses: { '200': { description: 'Dataset stats' } },
      },
    };
    paths[`${ds.endpoint}/{id}`] = {
      get: { summary: `Get ${ds.name} by ID`, security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Single item' } } },
      put: { summary: `Simulate replacing ${ds.name}`, security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Updated item' } } },
      patch: { summary: `Simulate updating ${ds.name}`, security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Updated item' } } },
      delete: { summary: `Simulate deleting ${ds.name}`, security: [{ ApiKeyAuth: [] }], responses: { '200': { description: 'Deleted confirmation' } } },
    };
  }

  return {
    openapi: '3.0.3',
    info: {
      title: 'APIHub Mock REST API',
      version: '1.0.0',
      description: 'Free developer-friendly Mock REST API Hub with 19 datasets, filtering, pagination, sorting, and response simulation.',
    },
    servers: [{ url: serverUrl }],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'x-api-key',
        },
      },
    },
    paths,
  };
}

export function getResourceStats(resource: string) {
  const dataset = getDatasetOrThrow(resource);
  const numericStats: Record<string, { min: number; max: number; avg: number }> = {};

  if (dataset.length > 0) {
    for (const key of Object.keys(dataset[0])) {
      if (key === 'id' || key.endsWith('Id')) continue;
      const nums = dataset
        .map((row) => row[key])
        .filter((val): val is number => typeof val === 'number');
      if (nums.length > 0) {
        const min = Math.min(...nums);
        const max = Math.max(...nums);
        const avg = Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
        numericStats[key] = { min, max, avg };
      }
    }
  }

  return {
    resource,
    total: dataset.length,
    numericStats,
  };
}

export function simulateMockLogin(body: unknown) {
  const payload = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const email = typeof payload.email === 'string' && payload.email.trim()
    ? payload.email.trim()
    : 'amina@example.dev';

  const matchedUser =
    DATASETS.users.find((u) => String(u.email).toLowerCase() === email.toLowerCase()) ??
    DATASETS.users[0];

  return {
    accessToken: `mock_jwt_${Buffer.from(email).toString('base64url')}`,
    tokenType: 'Bearer',
    expiresIn: 3600,
    user: matchedUser,
    simulated: true,
  };
}

export function listMockResource(resource: string, query: Request['query']) {
  const dataset = getDatasetOrThrow(resource);
  const filtered = applyFilters(dataset, query);
  const sorted = applySort(filtered, query);

  const total = sorted.length;
  const rawLimit = Number(query.limit);
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(Math.floor(rawLimit), 100) : 10;

  const rawPage = Number(query.page);
  const rawSkip = Number(query.skip);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const offset = Number.isFinite(rawSkip) && rawSkip >= 0 ? Math.floor(rawSkip) : (page - 1) * limit;

  const paged = sorted.slice(offset, offset + limit);
  const data = projectFields(paged, query.fields);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    data,
    meta: {
      resource,
      total,
      page: Number.isFinite(rawSkip) && rawSkip >= 0 ? Math.floor(offset / limit) + 1 : page,
      limit,
      totalPages,
      hasNext: offset + limit < total,
      hasPrev: offset > 0,
    },
  };
}

export function getMockResourceById(resource: string, id: string, fieldsParam: unknown) {
  const dataset = getDatasetOrThrow(resource);
  const item = dataset.find((entry) => String(entry.id) === id);
  if (!item) {
    throw new AppError(404, 'Item Not Found', `${resource} with id "${id}" not found.`);
  }
  const [projected] = projectFields([item], fieldsParam);
  return { data: projected };
}

export function createSimulatedResource(resource: string, body: unknown) {
  const dataset = getDatasetOrThrow(resource);
  const nextId = dataset.length + 1;
  return {
    data: { id: nextId, ...(body && typeof body === 'object' ? body : {}) },
    simulated: true,
    message: 'Simulated POST — mock datasets reset on server restart.',
  };
}

export function updateSimulatedResource(resource: string, id: string, body: unknown) {
  const dataset = getDatasetOrThrow(resource);
  const existing = dataset.find((entry) => String(entry.id) === id);
  if (!existing) {
    throw new AppError(404, 'Item Not Found', `${resource} with id "${id}" not found.`);
  }
  return {
    data: { ...existing, ...(body && typeof body === 'object' ? body : {}), id: existing.id },
    simulated: true,
  };
}

export function deleteSimulatedResource(resource: string, id: string) {
  const dataset = getDatasetOrThrow(resource);
  const existing = dataset.find((entry) => String(entry.id) === id);
  if (!existing) {
    throw new AppError(404, 'Item Not Found', `${resource} with id "${id}" not found.`);
  }
  return { deleted: true, id: existing.id, simulated: true };
}
