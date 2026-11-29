import type { ComponentType } from 'react';
import type { PlaygroundProps } from './shared';
import { EcommercePlayground } from './EcommercePlayground';
import { SocialPlayground } from './SocialPlayground';
import { FinancePlayground } from './FinancePlayground';
import { ProductivityPlayground } from './ProductivityPlayground';
import { EntertainmentPlayground } from './EntertainmentPlayground';
import { ReferencePlayground } from './ReferencePlayground';
import { AiScannerPlayground } from './AiScannerPlayground';

export interface ServicePlaygroundEntry {
  id: string;
  label: string;
  port: number;
  basePath: string;
  tagline: string;
  resources: string[];
  component: ComponentType<PlaygroundProps>;
}

export const PLAYGROUND_SERVICES: ServicePlaygroundEntry[] = [
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    port: 4001,
    basePath: '/api/v1/ecommerce',
    tagline: 'Products, categories, carts, orders, and reviews',
    resources: ['products', 'categories', 'carts', 'orders', 'reviews'],
    component: EcommercePlayground,
  },
  {
    id: 'social',
    label: 'Social',
    port: 4002,
    basePath: '/api/v1/social',
    tagline: 'Users, posts, comments, notifications, and nested social routes',
    resources: ['users', 'posts', 'comments', 'notifications'],
    component: SocialPlayground,
  },
  {
    id: 'finance',
    label: 'Finance',
    port: 4003,
    basePath: '/api/v1/finance',
    tagline: 'Invoices, credit/debit ledger transactions, and tech jobs',
    resources: ['invoices', 'transactions', 'jobs'],
    component: FinancePlayground,
  },
  {
    id: 'productivity',
    label: 'Productivity',
    port: 4004,
    basePath: '/api/v1/productivity',
    tagline: 'Todos, priority filters, events, and PATCH/POST mutations',
    resources: ['todos', 'events'],
    component: ProductivityPlayground,
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    port: 4005,
    basePath: '/api/v1/entertainment',
    tagline: '60 jokes, quotes, movies, and food recipes',
    resources: ['jokes', 'quotes', 'movies', 'recipes'],
    component: EntertainmentPlayground,
  },
  {
    id: 'reference',
    label: 'Reference',
    port: 4006,
    basePath: '/api/v1/reference',
    tagline: '250 countries with ISO codes, currencies, and calling codes',
    resources: ['countries'],
    component: ReferencePlayground,
  },
  {
    id: 'aicanner',
    label: 'AI Scanner',
    port: 4007,
    basePath: '/api/v1/aicanner',
    tagline: 'Multipart file upload & document scanner microservice',
    resources: ['scan'],
    component: AiScannerPlayground,
  },
];

export function getPlaygroundById(id?: string): ServicePlaygroundEntry {
  return PLAYGROUND_SERVICES.find((s) => s.id === id) ?? PLAYGROUND_SERVICES[0];
}

export function findPlaygroundIdForResource(resource?: string | null): string {
  if (!resource) return PLAYGROUND_SERVICES[0].id;
  const match = PLAYGROUND_SERVICES.find((s) => s.resources.includes(resource));
  return match?.id ?? PLAYGROUND_SERVICES[0].id;
}
