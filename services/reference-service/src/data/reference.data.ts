import { rawCountries } from './countries.data.js';

export const countries = rawCountries.map((country, index) => ({
  id: index + 1,
  ...country,
}));
