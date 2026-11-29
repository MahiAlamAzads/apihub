import crypto from "node:crypto";
import { getPool } from "./pool.js";

export type PlanTier = "free" | "pro";

export interface UserRecord {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    plan: PlanTier;
    createdAt: string;
}

export interface ApiKeyRecord {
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

interface UserRow {
    id: string;
    name: string;
    email: string;
    password_hash: string;
    plan: PlanTier;
    created_at: Date | string;
}

interface ApiKeyRow {
    id: string;
    user_id: string;
    name: string;
    key: string;
    prefix: string;
    active: boolean;
    request_count: number;
    last_used_at: Date | string | null;
    created_at: Date | string;
}

function toIso(val: Date | string): string {
    return val instanceof Date
        ? val.toISOString()
        : new Date(val).toISOString();
}

function mapUserRow(row: UserRow): UserRecord {
    return {
        id: row.id,
        name: row.name,
        email: row.email,
        passwordHash: row.password_hash,
        plan: row.plan,
        createdAt: toIso(row.created_at),
    };
}

function mapApiKeyRow(row: ApiKeyRow): ApiKeyRecord {
    return {
        id: row.id,
        userId: row.user_id,
        name: row.name,
        key: row.key,
        prefix: row.prefix,
        active: row.active,
        requestCount: row.request_count,
        lastUsedAt: row.last_used_at ? toIso(row.last_used_at) : null,
        createdAt: toIso(row.created_at),
    };
}

export function generateApiKeyValue(): { key: string; prefix: string } {
    const randomPart = crypto.randomBytes(20).toString("hex");
    const key = `aph_live_${randomPart}`;
    return {
        key,
        prefix: key.slice(0, 15),
    };
}

export async function findUserByEmail(
    email: string,
): Promise<UserRecord | undefined> {
    const normalized = email.trim().toLowerCase();
    const { rows } = await getPool().query<UserRow>(
        "SELECT id, name, email, password_hash, plan, created_at FROM users WHERE email = $1 LIMIT 1",
        [normalized],
    );
    return rows[0] ? mapUserRow(rows[0]) : undefined;
}

export async function findUserById(
    id: string,
): Promise<UserRecord | undefined> {
    const { rows } = await getPool().query<UserRow>(
        "SELECT id, name, email, password_hash, plan, created_at FROM users WHERE id = $1 LIMIT 1",
        [id],
    );
    return rows[0] ? mapUserRow(rows[0]) : undefined;
}

export async function createUser(input: {
    name: string;
    email: string;
    passwordHash: string;
}): Promise<UserRecord> {
    const id = crypto.randomUUID();
    const { rows } = await getPool().query<UserRow>(
        `INSERT INTO users (id, name, email, password_hash, plan)
     VALUES ($1, $2, $3, $4, 'free')
     RETURNING id, name, email, password_hash, plan, created_at`,
        [
            id,
            input.name.trim(),
            input.email.trim().toLowerCase(),
            input.passwordHash,
        ],
    );
    return mapUserRow(rows[0]);
}

export async function listKeysByUser(userId: string): Promise<ApiKeyRecord[]> {
    const { rows } = await getPool().query<ApiKeyRow>(
        `SELECT id, user_id, name, key, prefix, active, request_count, last_used_at, created_at
     FROM api_keys
     WHERE user_id = $1
     ORDER BY created_at DESC`,
        [userId],
    );
    return rows.map(mapApiKeyRow);
}

export async function findKeyByValue(
    keyValue: string,
): Promise<ApiKeyRecord | undefined> {
    const { rows } = await getPool().query<ApiKeyRow>(
        `SELECT id, user_id, name, key, prefix, active, request_count, last_used_at, created_at
     FROM api_keys
     WHERE key = $1
     LIMIT 1`,
        [keyValue],
    );
    return rows[0] ? mapApiKeyRow(rows[0]) : undefined;
}

export async function createApiKey(
    userId: string,
    name: string,
): Promise<ApiKeyRecord> {
    const id = crypto.randomUUID();
    const { key, prefix } = generateApiKeyValue();
    const { rows } = await getPool().query<ApiKeyRow>(
        `INSERT INTO api_keys (id, user_id, name, key, prefix, active, request_count)
     VALUES ($1, $2, $3, $4, $5, TRUE, 0)
     RETURNING id, user_id, name, key, prefix, active, request_count, last_used_at, created_at`,
        [id, userId, name.trim() || "Default Key", key, prefix],
    );
    return mapApiKeyRow(rows[0]);
}

export async function deleteApiKey(
    userId: string,
    keyId: string,
): Promise<boolean> {
    const result = await getPool().query(
        "DELETE FROM api_keys WHERE id = $1 AND user_id = $2",
        [keyId, userId],
    );
    return (result.rowCount ?? 0) > 0;
}

export async function toggleApiKey(
    userId: string,
    keyId: string,
    active: boolean,
): Promise<ApiKeyRecord | null> {
    const { rows } = await getPool().query<ApiKeyRow>(
        `UPDATE api_keys
     SET active = $1
     WHERE id = $2 AND user_id = $3
     RETURNING id, user_id, name, key, prefix, active, request_count, last_used_at, created_at`,
        [active, keyId, userId],
    );
    return rows[0] ? mapApiKeyRow(rows[0]) : null;
}

export async function recordKeyUsage(
    keyId: string,
): Promise<ApiKeyRecord | null> {
    const { rows } = await getPool().query<ApiKeyRow>(
        `UPDATE api_keys
     SET request_count = request_count + 1,
         last_used_at = NOW()
     WHERE id = $1
     RETURNING id, user_id, name, key, prefix, active, request_count, last_used_at, created_at`,
        [keyId],
    );
    return rows[0] ? mapApiKeyRow(rows[0]) : null;
}

export async function resetStore(): Promise<void> {
    await getPool().query("TRUNCATE TABLE api_keys, users CASCADE");
}

export async function getCreditByUser(_userId: string): Promise<void> {}
