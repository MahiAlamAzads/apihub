import { countries } from './data/reference.data.js';

export const REFERENCE_CATALOG = [
  { name: 'countries', label: 'Countries', category: 'Reference & Geo', description: 'Country reference data with ISO codes, dial codes, and currencies.', endpoint: '/api/v1/reference/countries', count: countries.length, fields: Object.keys(countries[0]), sampleQuery: '/api/v1/reference/countries?region=Asia' },
];
