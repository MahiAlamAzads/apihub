import {
  createApiKey,
  deleteApiKey,
  listKeysByUser,
  toggleApiKey,
  type PlanTier,
} from '../../db/store.js';
import { AppError } from '../../errors/AppError.js';

const MAX_FREE_KEYS = 5;

export async function getUserKeys(userId: string) {
  return listKeysByUser(userId);
}

export async function createUserKey(userId: string, plan: PlanTier, rawName: unknown) {
  const existing = await listKeysByUser(userId);
  if (plan === 'free' && existing.length >= MAX_FREE_KEYS) {
    throw new AppError(
      403,
      'Key Limit Reached',
      `Free accounts can have up to ${MAX_FREE_KEYS} active API keys. Delete an unused key to create a new one.`
    );
  }

  const name =
    typeof rawName === 'string' && rawName.trim()
      ? rawName.trim().slice(0, 50)
      : `Project Key ${existing.length + 1}`;

  return createApiKey(userId, name);
}

export async function setKeyActiveStatus(userId: string, keyId: string, active: unknown) {
  if (typeof active !== 'boolean') {
    throw new AppError(400, 'Validation Error', 'Boolean "active" field is required.');
  }

  const updated = await toggleApiKey(userId, keyId, active);
  if (!updated) {
    throw new AppError(404, 'Not Found', 'API key not found.');
  }

  return updated;
}

export async function removeUserKey(userId: string, keyId: string) {
  const deleted = await deleteApiKey(userId, keyId);
  if (!deleted) {
    throw new AppError(404, 'Not Found', 'API key not found.');
  }
  return { deleted: true, id: keyId };
}
