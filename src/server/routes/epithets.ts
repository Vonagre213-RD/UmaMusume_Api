import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";
import { filterTables } from "../helpers/filterTables.js";

export function epithetsRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/epithets",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const row = database.prepare(`select epithetId from epithet_names where en = ?`).get(String(req.query.name)) as { epithetId: string } | undefined;
                if (!row) {
                    return res.status(404).json({ error: "epithet not found" });
                }
                const data = parseTableToObject(database, "epithets", "OneToONe", { column: "id", value: row.epithetId });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "epithets", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            const conditions = [
                ...(req.query.character !== undefined ? [{ column: "char", value: String(req.query.character) }] : []),
                ...(req.query.rank !== undefined ? [{ column: "rank", value: String(req.query.rank) }] : [])
            ];
            if (conditions.length > 0) {
                return res.status(200).json(filterTables(database, "epithets", conditions));
            }
            res.status(200).json(parseTableToObject(database, "epithets", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    router.get(
        "/epithets/conditions",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "epithet_conditions", "OneToMany", { column: "epithetId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    return router;
}
