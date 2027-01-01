import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

export function scenariosRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/scenarios",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const data = parseTableToObject(database, "scenarios", "OneToONe", { column: "name", value: String(req.query.name) });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "scenarios", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            res.status(200).json(parseTableToObject(database, "scenarios", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    router.get(
        "/scenarios/stats",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "scenario_stats_caps", "OneToMany", { column: "scenarioId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/scenarios/links",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "scenario_links", "OneToMany", { column: "scenarioId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    return router;
}
