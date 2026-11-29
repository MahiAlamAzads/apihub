import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './modules/auth/auth.routes.js';
import keyRoutes from './modules/keys/keys.routes.js';
import creditRoutes from './modules/credit/credit.routes.js';
import * as catalogController from './modules/catalog/catalog.controller.js';
import { createServiceGateway } from './gateway/serviceGateway.js';
import { SERVICES } from './gateway/services.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.use(cors({ origin: '*' }));
  app.use(express.json({ limit: '1mb' }));
  app.use(
    rateLimit({
      windowMs: 1000,
      limit: 1000,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
    })
  );

  // Attach a unique Request ID and X-Response-Time to every response
  app.use((req, res, next) => {
    const start = performance.now();
    const requestId = (req.headers['x-request-id'] as string) || crypto.randomUUID();
    res.setHeader('X-Request-Id', requestId);

    const origEnd = res.end.bind(res);
    res.end = ((...args: Parameters<typeof origEnd>) => {
      if (!res.headersSent) {
        res.setHeader('X-Response-Time', `${(performance.now() - start).toFixed(2)}ms`);
      }
      return origEnd(...args);
    }) as typeof res.end;

    next();
  });

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'apihub-gateway',
      plan: 'free',
      timestamp: new Date().toISOString(),
    });
  });

  // Core APIHub routes
  app.get('/api/catalog', catalogController.catalog);
  app.get('/api/openapi.json', catalogController.openapi);

  // Core APIHub routes for authentication, API keys, and credit management
  app.use('/auth', authRoutes);
  app.use('/keys', keyRoutes);
  app.use('/credit', creditRoutes);

  // Microservices (proxied over HTTP to each service's port / URL)
  for (const service of SERVICES) {
    app.use(service.mountPath, createServiceGateway(service));
  }

  app.use((_req, res) => {
    res.status(404).json({
      error: 'Not Found',
      message: 'Endpoint does not exist. Visit GET /api/catalog for available mock APIs.',
    });
  });

  app.use(errorHandler);

  return app;
}
