import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import ecommerceRoutes from '@apihub/ecommerce-service/routes';
import socialRoutes from '@apihub/social-service/routes';
import financeRoutes from '@apihub/finance-service/routes';
import productivityRoutes from '@apihub/productivity-service/routes';
import entertainmentRoutes from '@apihub/entertainment-service/routes';
import referenceRoutes from '@apihub/reference-service/routes';
import authRoutes from './modules/auth/auth.routes.js';
import keyRoutes from './modules/keys/keys.routes.js';
import creditRoutes from './modules/credit/credit.routes.js';
import mockRoutes from './modules/mock/mock.routes.js';
import * as mockController from './modules/mock/mock.controller.js';
import { createServiceGateway } from './gateway/serviceGateway.js';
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
  app.get('/api/catalog', mockController.catalog);
  app.get('/api/openapi.json', mockController.openapi);
  app.use('/auth', authRoutes);
  app.use('/keys', keyRoutes);
  app.use('/credit', creditRoutes);

  // Microservices (local in-process by default, or proxied when *_SERVICE_URL is set)
  app.use('/api/v1/ecommerce', createServiceGateway('ecommerce-service', 'ECOMMERCE_SERVICE_URL', ecommerceRoutes));
  app.use('/api/v1/social', createServiceGateway('social-service', 'SOCIAL_SERVICE_URL', socialRoutes));
  app.use('/api/v1/finance', createServiceGateway('finance-service', 'FINANCE_SERVICE_URL', financeRoutes));
  app.use('/api/v1/productivity', createServiceGateway('productivity-service', 'PRODUCTIVITY_SERVICE_URL', productivityRoutes));
  app.use('/api/v1/entertainment', createServiceGateway('entertainment-service', 'ENTERTAINMENT_SERVICE_URL', entertainmentRoutes));
  app.use('/api/v1/reference', createServiceGateway('reference-service', 'REFERENCE_SERVICE_URL', referenceRoutes));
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
