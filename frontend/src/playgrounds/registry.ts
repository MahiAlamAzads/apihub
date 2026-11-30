export interface ServicePlaygroundEntry {
  id: string;
  label: string;
  port: number;
  basePath: string;
  tagline: string;
  resources: string[];
}

export const PLAYGROUND_SERVICES: ServicePlaygroundEntry[] = [
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    port: 4001,
    basePath: '/api/v1/ecommerce',
    tagline: 'Products, categories, carts, orders, and reviews',
    resources: ['products', 'categories', 'carts', 'orders', 'reviews'],
  },
  {
    id: 'social',
    label: 'Social',
    port: 4002,
    basePath: '/api/v1/social',
    tagline: 'Users, posts, comments, notifications, and nested social routes',
    resources: ['users', 'posts', 'comments', 'notifications'],
  },
  {
    id: 'finance',
    label: 'Finance',
    port: 4003,
    basePath: '/api/v1/finance',
    tagline: 'Invoices, credit/debit ledger transactions, and tech jobs',
    resources: ['invoices', 'transactions', 'jobs'],
  },
  {
    id: 'productivity',
    label: 'Productivity',
    port: 4004,
    basePath: '/api/v1/productivity',
    tagline: 'Todos, priority filters, events, and PATCH/POST mutations',
    resources: ['todos', 'events'],
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    port: 4005,
    basePath: '/api/v1/entertainment',
    tagline: '60 jokes, quotes, movies, and food recipes',
    resources: ['jokes', 'quotes', 'movies', 'recipes'],
  },
  {
    id: 'reference',
    label: 'Reference',
    port: 4006,
    basePath: '/api/v1/reference',
    tagline: '250 countries with ISO codes, currencies, and calling codes',
    resources: ['countries'],
  },
  {
    id: 'aicanner',
    label: 'AI Scanner',
    port: 4007,
    basePath: '/api/v1/aicanner',
    tagline: 'Multipart file upload & document scanner microservice',
    resources: ['scan'],
  },
];

export function findPlaygroundIdForResource(resource?: string | null): string {
  if (!resource) return PLAYGROUND_SERVICES[0].id;
  const match = PLAYGROUND_SERVICES.find((s) => s.resources.includes(resource));
  return match?.id ?? PLAYGROUND_SERVICES[0].id;
}
