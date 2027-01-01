import type { Request } from "express";
import type { ParseOptions } from "../../types/database/parseTableToObject.js";

export function getQueryOptions(req: Request, defaultSelect?: string[]): ParseOptions {
    const limitParam = req.query.limit !== undefined ? Number(req.query.limit) : undefined;
    const offsetParam = req.query.offset !== undefined ? Number(req.query.offset) : undefined;
    const selectParam = req.query.select !== undefined
        ? String(req.query.select).split(",").map((s) => s.trim()).filter(Boolean)
        : defaultSelect;

    return {
        ...(selectParam ? { select: selectParam } : {}),
        ...(limitParam !== undefined && !Number.isNaN(limitParam) ? { limit: Math.max(1, limitParam) } : {}),
        ...(offsetParam !== undefined && !Number.isNaN(offsetParam) ? { offset: Math.max(0, offsetParam) } : {})
    };
}

