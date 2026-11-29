import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import '../src/config/env.js';

// Always isolate tests from the development database
if (process.env.TEST_DATABASE_URL?.trim()) {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL.trim();
} else if (process.env.DATABASE_URL?.trim()) {
  const dbUrl = new URL(process.env.DATABASE_URL.trim());
  if (!dbUrl.pathname.endsWith('_test')) {
    dbUrl.pathname = `${dbUrl.pathname}_test`;
  }
  process.env.DATABASE_URL = dbUrl.toString();
}
process.env.JWT_SECRET ||= 'test-jwt-secret';

import type { Server } from 'node:http';
import { createApp } from '../src/app.js';
import { resetStore } from '../src/db/store.js';
import { runMigrations } from '../src/db/migrate.js';
import { closePool } from '../src/db/pool.js';

const app = createApp();
const serviceServers: Server[] = [];

const SERVICE_MODULES = [
  { envVar: 'ECOMMERCE_SERVICE_URL', path: '../../services/ecommerce-service/src/app.js' },
  { envVar: 'SOCIAL_SERVICE_URL', path: '../../services/social-service/src/app.js' },
  { envVar: 'FINANCE_SERVICE_URL', path: '../../services/finance-service/src/app.js' },
  { envVar: 'PRODUCTIVITY_SERVICE_URL', path: '../../services/productivity-service/src/app.js' },
  { envVar: 'ENTERTAINMENT_SERVICE_URL', path: '../../services/entertainment-service/src/app.js' },
  { envVar: 'REFERENCE_SERVICE_URL', path: '../../services/reference-service/src/app.js' },
];

describe('APIHub Backend', () => {
  beforeAll(async () => {
    await runMigrations();

    for (const svc of SERVICE_MODULES) {
      const mod = await import(svc.path);
      const svcApp = mod.createServiceApp();
      const srv = await new Promise<Server>((resolve) => {
        const s = svcApp.listen(0, '127.0.0.1', () => resolve(s));
      });
      serviceServers.push(srv);
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      process.env[svc.envVar] = `http://127.0.0.1:${port}`;
    }
  });

  beforeEach(async () => {
    await resetStore();
  });

  afterAll(async () => {
    await Promise.all(
      serviceServers.map((srv) => new Promise<void>((resolve) => srv.close(() => resolve())))
    );
    await closePool();
  });

  it('serves health and public catalog without an API key', async () => {
    const health = await request(app).get('/health');
    expect(health.status).toBe(200);
    expect(health.body.plan).toBe('free');

    const catalog = await request(app).get('/api/catalog');
    expect(catalog.status).toBe(200);
    expect(catalog.headers['x-request-id']).toBeTruthy();
    expect(catalog.headers['x-response-time']).toMatch(/ms$/);
    expect(catalog.body.datasets.length).toBe(19);
    expect(catalog.body.groups.length).toBe(6);
    expect(catalog.body.extraRoutes.length).toBeGreaterThanOrEqual(7);

    const openapi = await request(app).get('/api/openapi.json');
    expect(openapi.status).toBe(200);
    expect(openapi.body.openapi).toBe('3.0.3');
    expect(openapi.body.paths['/api/v1/entertainment/jokes']).toBeTruthy();
  });

  it('registers a user with a free API key, logs in, and manages keys', async () => {
    const reg = await request(app).post('/auth/register').send({
      name: 'Mahi Dev',
      email: 'mahi@example.dev',
      password: 'password123',
    });

    expect(reg.status).toBe(201);
    expect(reg.body.user.plan).toBe('free');
    expect(reg.body.apiKey.key).toMatch(/^aph_live_/);

    const token = reg.body.token;
    const login = await request(app).post('/auth/login').send({
      email: 'mahi@example.dev',
      password: 'password123',
    });
    expect(login.status).toBe(200);

    const createdKey = await request(app)
      .post('/keys')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Portfolio App' });
    expect(createdKey.status).toBe(201);

    const keyId = createdKey.body.key.id;
    const keyValue = createdKey.body.key.key;

    // Disable key and verify 403
    const disabled = await request(app)
      .patch(`/keys/${keyId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ active: false });
    expect(disabled.status).toBe(200);

    const blocked = await request(app)
      .get('/api/v1/social/users')
      .set('x-api-key', keyValue);
    expect(blocked.status).toBe(403);

    // Delete key
    const del = await request(app)
      .delete(`/keys/${keyId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(del.status).toBe(200);
  });

  it('requires a valid API key for /api/v1/* and supports pagination, filter, sort, search, fields, and simulation', async () => {
    const noKey = await request(app).get('/api/v1/ecommerce/products');
    expect(noKey.status).toBe(401);

    const reg = await request(app).post('/auth/register').send({
      name: 'Frontend Dev',
      email: 'dev@example.dev',
      password: 'password123',
    });
    const apiKey = reg.body.apiKey.key;

    // Filter + sort + fields via x-api-key
    const productsRes = await request(app)
      .get('/api/v1/ecommerce/products?category=electronics&sort=price&order=asc&fields=id,title,price')
      .set('x-api-key', apiKey);
    expect(productsRes.status).toBe(200);
    expect(productsRes.headers['x-apihub-plan']).toBe('free');
    expect(productsRes.headers['x-apihub-requests']).toBe('1');
    expect(productsRes.body.data.length).toBeGreaterThan(0);
    expect(Object.keys(productsRes.body.data[0])).toEqual(['id', 'title', 'price']);
    const prices = productsRes.body.data.map((p: { price: number }) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));

    // Pagination + query param key
    const pagedRes = await request(app).get(`/api/v1/social/users?page=2&limit=5&apiKey=${apiKey}`);
    expect(pagedRes.status).toBe(200);
    expect(pagedRes.body.data.length).toBe(5);
    expect(pagedRes.body.meta.page).toBe(2);
    expect(pagedRes.body.meta.hasPrev).toBe(true);

    // Search + range filter via Bearer key
    const searchRes = await request(app)
      .get('/api/v1/ecommerce/products?q=keyboard&price_gte=100')
      .set('Authorization', `Bearer ${apiKey}`);
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.length).toBe(1);

    // Nested route
    const commentsRes = await request(app)
      .get('/api/v1/social/posts/1/comments')
      .set('x-api-key', apiKey);
    expect(commentsRes.status).toBe(200);
    expect(commentsRes.body.data.length).toBe(2);

    // Simulated status
    const simStatus = await request(app)
      .get('/api/v1/productivity/todos?status=503')
      .set('x-api-key', apiKey);
    expect(simStatus.status).toBe(503);
    expect(simStatus.body.simulatedStatus).toBe(503);

    // Simulated POST
    const simPost = await request(app)
      .post('/api/v1/productivity/todos')
      .set('x-api-key', apiKey)
      .send({ todo: 'Test simulated create', completed: false });
    expect(simPost.status).toBe(201);
    expect(simPost.body.simulated).toBe(true);
    expect(simPost.body.data.todo).toBe('Test simulated create');

    // Random, stats, nested user/product routes, mock-login, and echo
    const randomQuote = await request(app).get('/api/v1/entertainment/quotes/random').set('x-api-key', apiKey);
    expect(randomQuote.status).toBe(200);
    expect(randomQuote.body.data.quote).toBeTruthy();

    const productStats = await request(app).get('/api/v1/ecommerce/products/stats').set('x-api-key', apiKey);
    expect(productStats.status).toBe(200);
    expect(productStats.body.total).toBe(12);
    expect(productStats.body.numericStats.price.min).toBeGreaterThan(0);

    const productReviews = await request(app).get('/api/v1/ecommerce/products/1/reviews').set('x-api-key', apiKey);
    expect(productReviews.status).toBe(200);
    expect(productReviews.body.data.length).toBe(2);

    const userPosts = await request(app).get('/api/v1/social/users/1/posts').set('x-api-key', apiKey);
    expect(userPosts.status).toBe(200);
    expect(userPosts.body.data.length).toBe(2);

    const mockLogin = await request(app)
      .post('/api/v1/auth/mock-login')
      .set('x-api-key', apiKey)
      .send({ email: 'amina@example.dev' });
    expect(mockLogin.status).toBe(200);
    expect(mockLogin.body.accessToken).toMatch(/^mock_jwt_/);

    const echoRes = await request(app)
      .post('/api/v1/echo?foo=bar')
      .set('x-api-key', apiKey)
      .send({ hello: 'world' });
    expect(echoRes.status).toBe(200);
    expect(echoRes.body.body.hello).toBe('world');
    expect(echoRes.body.query.foo).toBe('bar');

    // Huge jokes dataset + filtered random jokes
    const jokesList = await request(app).get('/api/v1/entertainment/jokes?limit=100').set('x-api-key', apiKey);
    expect(jokesList.status).toBe(200);
    expect(jokesList.body.meta.total).toBe(60);

    const randomJokes = await request(app)
      .get('/api/v1/entertainment/jokes/random?category=programming&count=3')
      .set('x-api-key', apiKey);
    expect(randomJokes.status).toBe(200);
    expect(randomJokes.body.data.length).toBe(3);
    expect(randomJokes.body.data.every((j: { category: string }) => j.category === 'programming')).toBe(true);

    // Countries rich schema (all 250 countries)
    const countriesMeta = await request(app)
      .get('/api/v1/reference/countries?limit=1')
      .set('x-api-key', apiKey);
    expect(countriesMeta.status).toBe(200);
    expect(countriesMeta.body.meta.total).toBe(250);

    const bdCountry = await request(app)
      .get('/api/v1/reference/countries?code=BD')
      .set('x-api-key', apiKey);
    expect(bdCountry.status).toBe(200);
    expect(bdCountry.body.data[0].name).toBe('Bangladesh');
    expect(bdCountry.body.data[0].currency.code).toBe('BDT');
    expect(bdCountry.body.data[0].callingCode).toBe('+880');
    expect(bdCountry.body.data[0].flag).toBeTruthy();
    expect(bdCountry.body.data[0].translations).toBeUndefined();

    // Malformed JSON returns 400
    const badJson = await request(app)
      .post('/api/v1/echo')
      .set('x-api-key', apiKey)
      .set('Content-Type', 'application/json')
      .send('{"broken":');
    expect(badJson.status).toBe(400);

    // Distributed HTTP proxy headers and 502 Bad Gateway when a service is unreachable
    expect(bdCountry.headers['x-upstream-service']).toBe('reference-service');

    const prevRefUrl = process.env.REFERENCE_SERVICE_URL;
    process.env.REFERENCE_SERVICE_URL = 'http://127.0.0.1:1';
    try {
      const down = await request(app)
        .get('/api/v1/reference/countries?code=BD')
        .set('x-api-key', apiKey);
      expect(down.status).toBe(502);
      expect(down.body.error).toBe('Bad Gateway');
    } finally {
      process.env.REFERENCE_SERVICE_URL = prevRefUrl;
    }
  });
});
