import { ECOMMERCE_CATALOG } from '@apihub/ecommerce-service/catalog';
import { SOCIAL_CATALOG } from '@apihub/social-service/catalog';
import { FINANCE_CATALOG } from '@apihub/finance-service/catalog';
import { PRODUCTIVITY_CATALOG } from '@apihub/productivity-service/catalog';
import { ENTERTAINMENT_CATALOG } from '@apihub/entertainment-service/catalog';
import { REFERENCE_CATALOG } from '@apihub/reference-service/catalog';

export interface DatasetMeta {
  name: string;
  label: string;
  category: string;
  description: string;
  endpoint: string;
  count: number;
  fields: string[];
  sampleQuery: string;
}

export interface DatasetGroup {
  id: string;
  label: string;
  description: string;
  datasets: DatasetMeta[];
}

export const DATASET_CATALOG: DatasetMeta[] = [
  ...ECOMMERCE_CATALOG,
  ...SOCIAL_CATALOG,
  ...FINANCE_CATALOG,
  ...PRODUCTIVITY_CATALOG,
  ...ENTERTAINMENT_CATALOG,
  ...REFERENCE_CATALOG,
];

const GROUP_DESCRIPTIONS: Record<string, string> = {
  'E-Commerce & Retail': 'Storefronts, product catalogs, carts, orders, and customer reviews.',
  'Social & Content': 'User profiles, blog posts, threaded comments, and notifications.',
  'Finance & Business': 'SaaS invoices, wallet transactions, and tech job boards.',
  'Productivity & Events': 'Task managers, checklists, conferences, and meetups.',
  'Entertainment & Fun': 'Jokes, quotes, movies, and food recipes.',
  'Reference & Geo': 'Country codes, currencies, regions, and capitals.',
};

export const DATASET_GROUPS: DatasetGroup[] = Object.entries(GROUP_DESCRIPTIONS).map(
  ([label, description]) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    label,
    description,
    datasets: DATASET_CATALOG.filter((ds) => ds.category === label),
  })
);
