import type { NextFunction, Request, Response } from 'express';
import {
  createSimulatedResource,
  deleteSimulatedResource,
  getCatalogData,
  getMockResourceById,
  getOpenApiSpec,
  getPostComments,
  getProductReviews,
  getRandomResourceItems,
  getResourceStats,
  getSimulatedOutcome,
  getUserSubresource,
  listMockResource,
  simulateMockLogin,
  updateSimulatedResource,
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

export async function postComments(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(getPostComments(Number(req.params.id)));
  } catch (err) {
    next(err);
  }
}

export async function productReviews(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(getProductReviews(Number(req.params.id)));
  } catch (err) {
    next(err);
  }
}

export async function userSubresource(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = getUserSubresource(Number(req.params.id), String(req.params.subresource));
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function random(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = getRandomResourceItems(String(req.params.resource), req.query);
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function stats(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = getResourceStats(String(req.params.resource));
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const resource = String(req.params.resource);
    const result = listMockResource(resource, req.query);
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = getMockResourceById(
      String(req.params.resource),
      String(req.params.id),
      req.query.fields
    );
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = createSimulatedResource(String(req.params.resource), req.body);
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = updateSimulatedResource(
      String(req.params.resource),
      String(req.params.id),
      req.body
    );
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = deleteSimulatedResource(String(req.params.resource), String(req.params.id));
    const simulated = await getSimulatedOutcome(req.query);
    if (simulated) {
      res.status(simulated.status).json(simulated.body);
      return;
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}
