import { Router, type Request, type Response } from 'express';
import { requireApiKey } from '../middleware/auth.js';
import { getServiceUrl, type ServiceDefinition } from './services.js';

async function readRawBody(req: Request): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

/**
 * Proxies every microservice request over HTTP to its configured port or remote host.
 */
export function createServiceGateway(service: ServiceDefinition): Router {
  const gateway = Router();
  gateway.use(requireApiKey);

  gateway.use(async (req: Request, res: Response) => {
    const baseUrl = getServiceUrl(service);
    console.log(`Proxying request to ${service.name} at ${baseUrl}${req.url}`);
    const target = `${baseUrl}${req.url}`;

    try {
      const headers: Record<string, string> = {};

      const requestId = res.getHeader('X-Request-Id') ?? req.headers['x-request-id'];
      if (typeof requestId === 'string' && requestId.trim()) {
        headers['x-request-id'] = requestId.trim();
      }
      if (typeof req.headers.accept === 'string' && req.headers.accept.trim()) {
        headers.accept = req.headers.accept;
      }

      const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
      let body: BodyInit | undefined;

      if (hasBody) {
        const contentType = req.headers['content-type'] ?? '';
        if (contentType.includes('application/json') || contentType.includes('+json')) {
          headers['content-type'] = 'application/json';
          body = JSON.stringify(req.body ?? {});
        } else {
          if (typeof contentType === 'string' && contentType.trim()) {
            headers['content-type'] = contentType;
          }
          if (!req.readableEnded) {
            const raw = await readRawBody(req);
            body = new Uint8Array(raw);
          }
        }
      }

      const upstream = await fetch(target, {
        method: req.method,
        headers,
        body,
      });

      const responseBuffer = Buffer.from(await upstream.arrayBuffer());
      res.status(upstream.status);
      res.setHeader('X-Upstream-Service', service.name);
      res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
      res.send(responseBuffer);
    } catch {
      res.status(502).json({
        error: 'Bad Gateway',
        message: `${service.name} is unreachable at ${baseUrl}. Make sure the service is running.`,
      });
    }
  });

  return gateway;
}
