import type { NextFunction, Request, Response } from "express";

export class ServiceError extends Error {
  statusCode: number;
  error: string;

  constructor(statusCode: number, error: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.error = error;
  }
}

const RESERVED_QUERY_KEYS = new Set([
  "page",
  "limit",
  "skip",
  "count",
  "q",
  "search",
  "sort",
  "sortBy",
  "order",
  "fields",
  "delay",
  "status",
  "apiKey",
  "api_key",
]);

const MAX_DELAY_MS = 5000;

export async function getSimulatedOutcome(query: Request["query"]): Promise<{
  status: number;
  body: Record<string, unknown>;
} | null> {
  const rawDelay = Number(query.delay);
  if (Number.isFinite(rawDelay) && rawDelay > 0) {
    const ms = Math.min(Math.floor(rawDelay), MAX_DELAY_MS);
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  const rawStatus = Number(query.status);
  if (Number.isInteger(rawStatus) && rawStatus >= 100 && rawStatus <= 599 && rawStatus !== 200) {
    return {
      status: rawStatus,
      body: {
        simulatedStatus: rawStatus,
        message: `Simulated HTTP ${rawStatus} response from APIHub`,
        timestamp: new Date().toISOString(),
      },
    };
  }

  return null;
}

export function withSimulation(
  handler: (req: Request, res: Response, next: NextFunction) => unknown
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sim = await getSimulatedOutcome(req.query);
      if (sim) {
        res.status(sim.status).json(sim.body);
        return;
      }
      await handler(req, res, next);
    } catch (err) {
      next(err);
    }
  };
}

function matchesFilterValue(itemValue: unknown, rawQueryValue: string): boolean {
  if (itemValue === undefined || itemValue === null) return false;
  if (typeof itemValue === "boolean") {
    return String(itemValue) === rawQueryValue.toLowerCase();
  }
  if (typeof itemValue === "number") {
    const num = Number(rawQueryValue);
    return Number.isFinite(num) && itemValue === num;
  }
  if (Array.isArray(itemValue)) {
    return itemValue.some((entry) => String(entry).toLowerCase() === rawQueryValue.toLowerCase());
  }
  return String(itemValue).toLowerCase() === rawQueryValue.toLowerCase();
}

export function applyFilters(
  items: Record<string, unknown>[],
  query: Request["query"]
): Record<string, unknown>[] {
  let result = [...items];

  const searchTerm = (query.q ?? query.search) as string | undefined;
  if (typeof searchTerm === "string" && searchTerm.trim()) {
    const needle = searchTerm.trim().toLowerCase();
    result = result.filter((item) =>
      Object.values(item).some((val) => {
        if (typeof val === "string") return val.toLowerCase().includes(needle);
        if (Array.isArray(val)) return val.some((v) => String(v).toLowerCase().includes(needle));
        return false;
      })
    );
  }

  for (const [key, value] of Object.entries(query)) {
    if (RESERVED_QUERY_KEYS.has(key) || typeof value !== "string" || !value.trim()) continue;

    if (key.endsWith("_gte")) {
      const field = key.slice(0, -4);
      const min = Number(value);
      if (Number.isFinite(min)) {
        result = result.filter((item) => typeof item[field] === "number" && (item[field] as number) >= min);
      }
      continue;
    }

    if (key.endsWith("_lte")) {
      const field = key.slice(0, -4);
      const max = Number(value);
      if (Number.isFinite(max)) {
        result = result.filter((item) => typeof item[field] === "number" && (item[field] as number) <= max);
      }
      continue;
    }

    result = result.filter((item) => matchesFilterValue(item[key], value.trim()));
  }

  return result;
}

export function applySort(
  items: Record<string, unknown>[],
  query: Request["query"]
): Record<string, unknown>[] {
  const sortField = (query.sort ?? query.sortBy) as string | undefined;
  if (typeof sortField !== "string" || !sortField.trim()) return items;

  const order = String(query.order ?? "asc").toLowerCase() === "desc" ? -1 : 1;
  return [...items].sort((a, b) => {
    const av = a[sortField];
    const bv = b[sortField];
    if (av === bv) return 0;
    if (av === undefined || av === null) return 1;
    if (bv === undefined || bv === null) return -1;
    if (typeof av === "number" && typeof bv === "number") {
      return (av - bv) * order;
    }
    return String(av).localeCompare(String(bv)) * order;
  });
}

export function projectFields(
  items: Record<string, unknown>[],
  fieldsParam: unknown
): Record<string, unknown>[] {
  if (typeof fieldsParam !== "string" || !fieldsParam.trim()) return items;
  const fields = fieldsParam
    .split(",")
    .map((f) => f.trim())
    .filter(Boolean);
  if (fields.length === 0) return items;

  return items.map((item) => {
    const projected: Record<string, unknown> = {};
    for (const field of fields) {
      if (field in item) projected[field] = item[field];
    }
    return projected;
  });
}

export function listItems(
  resource: string,
  dataset: Record<string, unknown>[],
  query: Request["query"]
) {
  const filtered = applyFilters(dataset, query);
  const sorted = applySort(filtered, query);

  const total = sorted.length;
  const rawLimit = Number(query.limit);
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(Math.floor(rawLimit), 100) : 10;

  const rawPage = Number(query.page);
  const rawSkip = Number(query.skip);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;
  const offset = Number.isFinite(rawSkip) && rawSkip >= 0 ? Math.floor(rawSkip) : (page - 1) * limit;

  const paged = sorted.slice(offset, offset + limit);
  const data = projectFields(paged, query.fields);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    data,
    meta: {
      resource,
      total,
      page: Number.isFinite(rawSkip) && rawSkip >= 0 ? Math.floor(offset / limit) + 1 : page,
      limit,
      totalPages,
      hasNext: offset + limit < total,
      hasPrev: offset > 0,
    },
  };
}

export function getItemById(
  resource: string,
  dataset: Record<string, unknown>[],
  rawId: string | string[],
  fieldsParam: unknown
) {
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const item = dataset.find((entry) => String(entry.id) === id);
  if (!item) {
    throw new ServiceError(404, "Item Not Found", `${resource} with id "${id}" not found.`);
  }
  const [projected] = projectFields([item], fieldsParam);
  return { data: projected };
}

export function getRandomItems(
  resource: string,
  dataset: Record<string, unknown>[],
  query: Request["query"]
) {
  const filtered = applyFilters(dataset, query);
  if (filtered.length === 0) {
    throw new ServiceError(404, "Not Found", `No matching items found in "${resource}".`);
  }

  const rawCount = Number(query.count);
  const count = Number.isFinite(rawCount) && rawCount >= 1
    ? Math.min(Math.floor(rawCount), filtered.length)
    : 1;

  const shuffled = [...filtered].sort(() => Math.random() - 0.5).slice(0, count);
  return count === 1
    ? { data: shuffled[0] }
    : { data: shuffled, meta: { resource, count: shuffled.length } };
}

export function getDatasetStats(resource: string, dataset: Record<string, unknown>[]) {
  const numericStats: Record<string, { min: number; max: number; avg: number }> = {};

  if (dataset.length > 0) {
    for (const key of Object.keys(dataset[0])) {
      if (key === "id" || key.endsWith("Id")) continue;
      const nums = dataset
        .map((row) => row[key])
        .filter((val): val is number => typeof val === "number");
      if (nums.length > 0) {
        const min = Math.min(...nums);
        const max = Math.max(...nums);
        const avg = Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
        numericStats[key] = { min, max, avg };
      }
    }
  }

  return {
    resource,
    total: dataset.length,
    numericStats,
  };
}

export function createSimulatedItem(dataset: Record<string, unknown>[], body: unknown) {
  const nextId = dataset.length + 1;
  return {
    data: { id: nextId, ...(body && typeof body === "object" ? body : {}) },
    simulated: true,
    message: "Simulated POST — mock datasets reset on server restart.",
  };
}

export function updateSimulatedItem(
  resource: string,
  dataset: Record<string, unknown>[],
  rawId: string | string[],
  body: unknown,
  isPatch: boolean
) {
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const existing = dataset.find((entry) => String(entry.id) === id);
  if (!existing) {
    throw new ServiceError(404, "Item Not Found", `${resource} with id "${id}" not found.`);
  }
  const updates = body && typeof body === "object" ? body : {};
  const data = isPatch
    ? { ...existing, ...updates, id: existing.id }
    : { id: existing.id, ...updates };

  return {
    data,
    simulated: true,
    message: `Simulated ${isPatch ? "PATCH" : "PUT"} — mock datasets reset on server restart.`,
  };
}

export function deleteSimulatedItem(
  resource: string,
  dataset: Record<string, unknown>[],
  rawId: string | string[]
) {
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const existing = dataset.find((entry) => String(entry.id) === id);
  if (!existing) {
    throw new ServiceError(404, "Item Not Found", `${resource} with id "${id}" not found.`);
  }
  return {
    deleted: true,
    id: existing.id,
    simulated: true,
    message: "Simulated DELETE — mock datasets reset on server restart.",
  };
}
