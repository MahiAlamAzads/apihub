export interface ServiceDefinition {
  name: string;
  mountPath: string;
  envVar: string;
  defaultUrl: string;
  hasCatalog?: boolean;
}

export const SERVICES: ServiceDefinition[] = [
  {
    name: 'ecommerce-service',
    mountPath: '/api/v1/ecommerce',
    envVar: 'ECOMMERCE_SERVICE_URL',
    defaultUrl: 'http://localhost:4001',
    hasCatalog: true,
  },
  {
    name: 'social-service',
    mountPath: '/api/v1/social',
    envVar: 'SOCIAL_SERVICE_URL',
    defaultUrl: 'http://localhost:4002',
    hasCatalog: true,
  },
  {
    name: 'finance-service',
    mountPath: '/api/v1/finance',
    envVar: 'FINANCE_SERVICE_URL',
    defaultUrl: 'http://localhost:4003',
    hasCatalog: true,
  },
  {
    name: 'productivity-service',
    mountPath: '/api/v1/productivity',
    envVar: 'PRODUCTIVITY_SERVICE_URL',
    defaultUrl: 'http://localhost:4004',
    hasCatalog: true,
  },
  {
    name: 'entertainment-service',
    mountPath: '/api/v1/entertainment',
    envVar: 'ENTERTAINMENT_SERVICE_URL',
    defaultUrl: 'http://localhost:4005',
    hasCatalog: true,
  },
  {
    name: 'reference-service',
    mountPath: '/api/v1/reference',
    envVar: 'REFERENCE_SERVICE_URL',
    defaultUrl: 'http://localhost:4006',
    hasCatalog: true,
  },
  {
    name: 'aicanner-service',
    mountPath: '/api/v1/aicanner',
    envVar: 'AICANNER_SERVICE_URL',
    defaultUrl: 'http://localhost:4007',
    hasCatalog: false,
  },
];

export function getServiceUrl(service: ServiceDefinition): string {
  return (process.env[service.envVar]?.trim() || service.defaultUrl).replace(/\/+$/, '');
}
