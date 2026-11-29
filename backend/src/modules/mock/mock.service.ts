import type { Request } from 'express';
import { buildDatasetGroups, fetchCatalogDatasets } from './mock.data.js';

const MAX_DELAY_MS = 5000;

export async function getCatalogData() {
  const datasets = await fetchCatalogDatasets();
  const groups = buildDatasetGroups(datasets);

  return {
    datasets,
    groups,
    extraRoutes: [
      { method: 'GET', path: '/api/v1/<module>/<resource>/random', description: 'Return 1 (or ?count=N) random items from a dataset' },
      { method: 'GET', path: '/api/v1/<module>/<resource>/stats', description: 'Return item count and numeric field min/max/avg stats' },
      { method: 'GET', path: '/api/v1/social/posts/:id/comments', description: 'Comments belonging to a post' },
      { method: 'GET', path: '/api/v1/social/users/:id/posts', description: 'Posts authored by a user' },
      { method: 'GET', path: '/api/v1/social/users/:id/notifications', description: 'Notifications belonging to a user' },
      { method: 'GET', path: '/api/v1/ecommerce/products/:id/reviews', description: 'Reviews belonging to a product' },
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

export function simulateMockLogin(body: unknown) {
  const payload = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const email =
    typeof payload.email === 'string' && payload.email.trim()
      ? payload.email.trim()
      : 'amina@example.dev';

  return {
    accessToken: `mock_jwt_${Buffer.from(email).toString('base64url')}`,
    tokenType: 'Bearer',
    expiresIn: 3600,
    user: {
      id: 1,
      name: 'Demo Developer',
      email,
      role: 'developer',
    },
    simulated: true,
  };
}

export async function getOpenApiSpec(serverUrl: string) {
  const datasets = await fetchCatalogDatasets();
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

  for (const ds of datasets) {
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
      description: 'Microservice-backed Mock REST API Hub with 19 datasets, filtering, pagination, sorting, and response simulation.',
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
