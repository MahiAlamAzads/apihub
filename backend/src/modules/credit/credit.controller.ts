import { NextFunction, Response } from "express";
import { AuthenticatedRequest } from "../../middleware/auth.js";
import { getUserCredit } from "./credit.service.js";

export async function show(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
): Promise<void> {
    try {
        const credit = await getUserCredit(req.user!.id);
        res.json(credit);
    } catch (err) {
        next(err);
    }
}
