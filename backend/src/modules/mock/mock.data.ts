import { SERVICES, getServiceUrl } from '../../gateway/services.js';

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

const GROUP_DESCRIPTIONS: Record<string, string> = {
  'E-Commerce & Retail': 'Storefronts, product catalogs, carts, orders, and customer reviews.',
  'Social & Content': 'User profiles, blog posts, threaded comments, and notifications.',
  'Finance & Business': 'SaaS invoices, wallet transactions, and tech job boards.',
  'Productivity & Events': 'Task managers, checklists, conferences, and meetups.',
  'Entertainment & Fun': 'Jokes, quotes, movies, and food recipes.',
  'Reference & Geo': 'Country codes, currencies, regions, and capitals.',
};

export async function fetchCatalogDatasets(): Promise<DatasetMeta[]> {
  const catalogServices = SERVICES.filter((s) => s.hasCatalog);
  const results = await Promise.allSettled(
    catalogServices.map(async (service) => {
      const url = `${getServiceUrl(service)}/catalog`;
      const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? (data as DatasetMeta[]) : [];
    })
  );

  const datasets: DatasetMeta[] = [];
  for (const result of results) {
    if (result.status === 'fulfilled') {
      datasets.push(...result.value);
    }
  }
  return datasets;
}

export function buildDatasetGroups(datasets: DatasetMeta[]): DatasetGroup[] {
  return Object.entries(GROUP_DESCRIPTIONS).map(([label, description]) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    label,
    description,
    datasets: datasets.filter((ds) => ds.category === label),
  }));
}
