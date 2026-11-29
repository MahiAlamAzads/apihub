import type { NextFunction, Request, Response } from 'express';
import { getCatalogData, getOpenApiSpec } from './catalog.service.js';

export async function catalog(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await getCatalogData());
  } catch (err) {
    next(err);
  }
}

export async function openapi(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const baseUrl = `${req.protocol}://${req.get('host') || 'localhost:4000'}`;
    res.json(await getOpenApiSpec(baseUrl));
  } catch (err) {
    next(err);
  }
}
