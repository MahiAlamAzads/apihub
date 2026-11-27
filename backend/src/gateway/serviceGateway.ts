import { Router, type NextFunction, type Request, type Response } from 'express';
import { requireApiKey } from '../middleware/auth.js';

/**
 * Routes requests for a microservice:
 * - If `envUrlVar` (e.g. ECOMMERCE_SERVICE_URL) is set, forwards the request over HTTP.
 * - Otherwise, runs the local Express router directly in this process.
 */
export function createServiceGateway(
  serviceName: string,
  envUrlVar: string,
  localRouter: Router
): Router {
  const gateway = Router();
  gateway.use(requireApiKey);

  gateway.use(async (req: Request, res: Response, next: NextFunction) => {
    const remoteUrl = process.env[envUrlVar]?.trim();

    // Local mode (default): run the service router directly
    if (!remoteUrl) {
      return localRouter(req, res, next);
    }

    // Remote mode: forward the request to the separate microservice server
    try {
      const target = `${remoteUrl.replace(/\/+$/, '')}${req.url}`;
      const hasBody = req.method !== 'GET' && req.method !== 'HEAD';

      const upstream = await fetch(target, {
        method: req.method,
        headers: { 'Content-Type': 'application/json' },
        body: hasBody ? JSON.stringify(req.body ?? {}) : undefined,
      });

      const body = await upstream.text();
      res.status(upstream.status);
      res.setHeader('X-Upstream-Service', serviceName);
      res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
      res.send(body);
    } catch {
      res.status(502).json({
        error: 'Bad Gateway',
        message: `${serviceName} is unreachable at ${remoteUrl}`,
      });
    }
  });

  return gateway;
}
