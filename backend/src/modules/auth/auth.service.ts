import bcrypt from 'bcryptjs';
import { createApiKey, createUser, findUserByEmail, type UserRecord } from '../../db/store.js';
import { signUserToken } from '../../middleware/auth.js';
import { AppError } from '../../errors/AppError.js';

export function serializeUser(user: UserRecord) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    plan: user.plan,
    createdAt: user.createdAt,
  };
}

export async function registerUser(input: {
  name?: unknown;
  email?: unknown;
  password?: unknown;
}) {
  const { name, email, password } = input;

  if (typeof name !== 'string' || name.trim().length < 2) {
    throw new AppError(400, 'Validation Error', 'Name must be at least 2 characters.');
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw new AppError(400, 'Validation Error', 'Please provide a valid email address.');
  }
  if (typeof password !== 'string' || password.length < 6) {
    throw new AppError(400, 'Validation Error', 'Password must be at least 6 characters.');
  }

  if (await findUserByEmail(email)) {
    throw new AppError(409, 'Conflict', 'An account with this email already exists.');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, passwordHash });
  const defaultKey = await createApiKey(user.id, 'Default Free Key');
  const token = signUserToken(user.id);

  return {
    token,
    user: serializeUser(user),
    apiKey: defaultKey,
  };
}

export async function loginUser(input: { email?: unknown; password?: unknown }) {
  const { email, password } = input;
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw new AppError(400, 'Validation Error', 'Email and password are required.');
  }

  const user = await findUserByEmail(email);
  if (!user) {
    throw new AppError(401, 'Unauthorized', 'Invalid email or password.');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new AppError(401, 'Unauthorized', 'Invalid email or password.');
  }

  const token = signUserToken(user.id);
  return {
    token,
    user: serializeUser(user),
  };
}
