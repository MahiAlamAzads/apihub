import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './modules/auth/auth.routes.js';
import keyRoutes from './modules/keys/keys.routes.js';
import creditRoutes from './modules/credit/credit.routes.js';
import mockRoutes from './modules/mock/mock.routes.js';
import * as mockController from './modules/mock/mock.controller.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  const globalRateLimiter = rateLimit({
    windowMs: 1000,
    limit: 1000,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      error: 'Too Many Requests',
      message: 'Global rate limit exceeded (1000 requests per second per IP).',
    },
  });

  app.use((req, res, next) => {
    const requestId = (req.headers['x-request-id'] as string) || crypto.randomUUID();
    const start = performance.now();
    res.setHeader('X-Request-Id', requestId);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');

    const origEnd = res.end.bind(res);
    res.end = ((...args: Parameters<typeof origEnd>) => {
      if (!res.headersSent) {
        res.setHeader('X-Response-Time', `${(performance.now() - start).toFixed(2)}ms`);
      }
      return origEnd(...args);
    }) as typeof res.end;

    next();
  });

  app.use(
    cors({
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key', 'X-Request-Id'],
      exposedHeaders: [
        'X-APIHub-Plan',
        'X-APIHub-Requests',
        'X-Request-Id',
        'X-Response-Time',
      ],
    })
  );
  app.use(globalRateLimiter);
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'apihub',
      plan: 'free',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/catalog', mockController.catalog);
  app.get('/api/openapi.json', mockController.openapi);
  app.use('/auth', authRoutes);
  app.use('/keys', keyRoutes);    
  app.use('/credit', creditRoutes);
  app.use('/api/v1', mockRoutes);

  app.use((_req, res) => {
    res.status(404).json({
      error: 'Not Found',
      message: 'Endpoint does not exist. Visit GET /api/catalog for available mock APIs.',
    });
  });

  app.use(errorHandler);

  return app;
}
