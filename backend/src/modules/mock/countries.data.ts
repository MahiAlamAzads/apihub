import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RawCountry {
  name: string;
  alpha2Code?: string;
  alpha3Code?: string;
  callingCodes?: string[];
  capital?: string;
  region?: string;
  subregion?: string;
  population?: number;
  area?: number;
  timezones?: string[];
  flag?: string;
  flags?: { svg?: string; png?: string };
  currencies?: Array<{ code?: string; name?: string; symbol?: string }>;
  languages?: Array<{ name?: string }>;
  independent?: boolean;
}

const jsonPath = path.join(__dirname, 'countries.json');
const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as RawCountry[];

export const rawCountries: Record<string, unknown>[] = parsed.map((c) => {
  const primaryCurrency = c.currencies?.[0];
  const callingCode = c.callingCodes?.[0]?.trim();

  return {
    name: c.name,
    code: c.alpha2Code ?? null,
    iso3: c.alpha3Code ?? null,
    callingCode: callingCode ? `+${callingCode}` : null,
    capital: c.capital || null,
    region: c.region || null,
    subregion: c.subregion || null,
    population: c.population ?? 0,
    area: c.area ?? null,
    currency: primaryCurrency
      ? {
          code: primaryCurrency.code ?? null,
          name: primaryCurrency.name ?? null,
          symbol: primaryCurrency.symbol ?? null,
        }
      : null,
    languages: (c.languages ?? []).map((l) => l.name).filter(Boolean),
    timezones: c.timezones ?? [],
    flag: c.flags?.svg ?? c.flag ?? null,
    independent: Boolean(c.independent),
  };
});
