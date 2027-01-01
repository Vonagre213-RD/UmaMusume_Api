import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";
import { filterTables } from "../helpers/filterTables.js";

export function racesRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/races",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const row = database.prepare(`select raceId from race_names where en = ?`).get(String(req.query.name)) as { raceId: string } | undefined;
                if (!row) {
                    return res.status(404).json({ error: "race not found" });
                }
                const data = parseTableToObject(database, "races", "OneToONe", { column: "id", value: row.raceId });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "races", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            const conditions = [
                ...(req.query.grade !== undefined ? [{ column: "grade", value: String(req.query.grade) }] : []),
                ...(req.query.surface !== undefined ? [{ column: "surface", value: String(req.query.surface) }] : []),
                ...(req.query.distance !== undefined ? [{ column: "distance", value: String(req.query.distance) }] : [])
            ];
            if (conditions.length > 0) {
                return res.status(200).json(filterTables(database, "races", conditions));
            }
            res.status(200).json(parseTableToObject(database, "races", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    return router;
}
