export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro';
  createdAt: string;
}

export interface ApiKey {
  id: string;
  userId: string;
  name: string;
  key: string;
  prefix: string;
  active: boolean;
  requestCount: number;
  lastUsedAt: string | null;
  createdAt: string;
}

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

export interface QueryParamDoc {
  name: string;
  example: string;
  description: string;
}

export interface ExtraRouteDoc {
  method: string;
  path: string;
  description: string;
}

export interface CatalogResponse {
  datasets: DatasetMeta[];
  groups?: DatasetGroup[];
  extraRoutes?: ExtraRouteDoc[];
  queryParams: QueryParamDoc[];
}
