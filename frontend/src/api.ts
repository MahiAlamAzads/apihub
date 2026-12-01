import type { ApiKey, CatalogResponse, User } from './types';

const TOKEN_STORAGE_KEY = 'apihub_token';

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

async function requestJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers);
  headers.set('x-apihub-api', '1');
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getCatalog: () => requestJson<CatalogResponse>('/api/catalog'),

  register: (payload: { name: string; email: string; password: string }) =>
    requestJson<{ token: string; user: User; apiKey: ApiKey }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    requestJson<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  me: () => requestJson<{ user: User }>('/auth/me'),

  listKeys: () => requestJson<{ keys: ApiKey[] }>('/keys'),

  createKey: (name: string) =>
    requestJson<{ key: ApiKey }>('/keys', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),

  toggleKey: (id: string, active: boolean) =>
    requestJson<{ key: ApiKey }>(`/keys/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ active }),
    }),

  deleteKey: (id: string) =>
    requestJson<{ deleted: boolean; id: string }>(`/keys/${id}`, {
      method: 'DELETE',
    }),
};
