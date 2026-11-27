import type { NextFunction, Response } from 'express';
import type { AuthenticatedRequest } from '../../middleware/auth.js';
import {
  createUserKey,
  getUserKeys,
  removeUserKey,
  setKeyActiveStatus,
} from './keys.service.js';

export async function list(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const keys = await getUserKeys(req.user!.id);
    res.json({ keys });
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const key = await createUserKey(req.user!.id, req.user!.plan, req.body?.name);
    res.status(201).json({ key });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const key = await setKeyActiveStatus(req.user!.id, String(req.params.id), req.body?.active);
    res.json({ key });
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const result = await removeUserKey(req.user!.id, String(req.params.id));
    res.json(result);
  } catch (err) {
    next(err);
  }
}
