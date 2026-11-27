import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import {
    findKeyByValue,
    findUserById,
    recordKeyUsage,
    type UserRecord,
    type ApiKeyRecord,
} from "../db/store.js";

// ============================================================
// TYPES & CONFIGURATION
// ============================================================

export interface AuthenticatedRequest extends Request {
    user?: UserRecord;
    apiKey?: ApiKeyRecord;
}

interface JwtPayload {
    sub?: string;
}

const JWT_SECRET = process.env.JWT_SECRET || "apihub-dev-secret-change-in-prod";

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Generate a JWT token for an authenticated user.
 */
export function signUserToken(userId: string): string {
    return jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: "7d" });
}

/**
 * Verify JWT token and return its payload.
 */
function verifyUserToken(token: string): JwtPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as JwtPayload;
    } catch {
        return null;
    }
}

/**
 * Extract Bearer token from Authorization header.
 */
function extractBearerToken(header?: string): string | null {
    if (!header?.startsWith("Bearer ")) return null;

    return header.slice(7).trim() || null;
}

/**
 * Extract API key from supported request locations.
 */
function extractApiKey(req: Request): string | null {
    const headerKey = req.headers["x-api-key"];

    if (typeof headerKey === "string" && headerKey.trim()) {
        return headerKey.trim();
    }

    const bearerToken = extractBearerToken(req.headers.authorization);

    if (bearerToken?.startsWith("aph_")) {
        return bearerToken;
    }

    const queryKey = req.query.apiKey ?? req.query.api_key;

    if (typeof queryKey === "string" && queryKey.trim()) {
        return queryKey.trim();
    }

    return null;
}

/**
 * Send a standardized authentication error.
 */
function sendAuthError(
    res: Response,
    status: number,
    error: string,
    message: string,
    extra?: Record<string, unknown>,
): void {
    res.status(status).json({
        error,
        message,
        ...extra,
    });
}

// ============================================================
// MIDDLEWARE: USER AUTHENTICATION
// ============================================================

export async function requireAuth(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
): Promise<void> {
    // Extract JWT from Authorization header
    const token = extractBearerToken(req.headers.authorization);

    if (!token || token.startsWith("aph_")) {
        sendAuthError(
            res,
            401,
            "Unauthorized",
            "Missing or invalid Authorization header. Expected: Bearer <token>.",
        );
        return;
    }

    // Verify JWT token
    const payload = verifyUserToken(token);

    if (!payload?.sub) {
        sendAuthError(res, 401, "Unauthorized", "Invalid or expired token.");
        return;
    }

    try {
        // Find user account
        const user = await findUserById(payload.sub);

        if (!user) {
            sendAuthError(res, 401, "Unauthorized", "User account not found.");
            return;
        }

        // Attach authenticated user to request
        req.user = user;

        next();
    } catch (err) {
        next(err);
    }
}

// ============================================================
// MIDDLEWARE: API KEY AUTHENTICATION
// ============================================================

export async function requireApiKey(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
): Promise<void> {
    // Extract API key
    const rawKey = extractApiKey(req);

    if (!rawKey) {
        sendAuthError(
            res,
            401,
            "API Key Required",
            "Pass your API key via x-api-key header, Authorization Bearer, or apiKey query parameter.",
            { docs: "/api/catalog" },
        );
        return;
    }

    try {
        // Validate API key
        const keyRecord = await findKeyByValue(rawKey);

        if (!keyRecord) {
            sendAuthError(
                res,
                401,
                "Invalid API Key",
                "The provided API key does not exist.",
            );
            return;
        }

        // Check API key status
        if (!keyRecord.active) {
            sendAuthError(
                res,
                403,
                "API Key Disabled",
                "This API key has been disabled. Re-enable it or create a new key in your dashboard.",
            );
            return;
        }

        // Record API key usage
        const updatedKey = (await recordKeyUsage(keyRecord.id)) ?? keyRecord;

        // Resolve API key owner
        const owner = await findUserById(updatedKey.userId);

        // Attach API key information to request
        req.apiKey = updatedKey;

        // Set API metadata response headers
        res.setHeader("X-APIHub-Plan", owner?.plan ?? "free");
        res.setHeader("X-APIHub-Requests", String(updatedKey.requestCount));

        next();
    } catch (err) {
        next(err);
    }
}
