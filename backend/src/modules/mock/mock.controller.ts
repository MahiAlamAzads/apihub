import type { NextFunction, Request, Response } from 'express';
import {
  getCatalogData,
  getOpenApiSpec,
  getSimulatedOutcome,
  simulateMockLogin,
} from './mock.service.js';

export function catalog(_req: Request, res: Response): void {
  res.json(getCatalogData());
}

export function openapi(req: Request, res: Response): void {
  const baseUrl = `${req.protocol}://${req.get('host') || 'localhost:4000'}`;
  res.json(getOpenApiSpec(baseUrl));
}

export async function echo(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json({
      method: req.method,
      path: req.originalUrl,
      query: req.query,
      body: req.body ?? null,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
}

export async function mockLogin(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(simulateMockLogin(req.body));
  } catch (err) {
    next(err);
  }
}
