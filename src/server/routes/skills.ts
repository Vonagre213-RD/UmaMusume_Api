import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";
import { filterTables } from "../helpers/filterTables.js";

export function skillsRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/skills",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const row = database.prepare(`select skillId from skill_names where enName = ?`).get(String(req.query.name)) as { skillId: string } | undefined;
                if (!row) {
                    return res.status(404).json({ error: "skill not found" });
                }
                const data = parseTableToObject(database, "skills", "OneToONe", { column: "id", value: row.skillId });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "skills", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            const conditions = [
                ...(req.query.rarity !== undefined ? [{ column: "rarity", value: String(req.query.rarity) }] : []),
                ...(req.query.activation !== undefined ? [{ column: "activation", value: String(req.query.activation) }] : [])
            ];
            if (conditions.length > 0) {
                return res.status(200).json(filterTables(database, "skills", conditions));
            }
            const options = getQueryOptions(req, ["id", "skillId", "baseCost", "activation", "rarity", "names", "iconImage"]);
            res.status(200).json(parseTableToObject(database, "skills", "OneToMany", undefined, options));
        })
    );

    router.get(
        "/skills/triggers",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "skill_trigger_groups", "OneToMany", { column: "skillId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/skills/variants",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "skill_variants", "OneToMany", { column: "skillId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/skills/obtentions",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "skill_obtentions", "OneToMany", { column: "skillId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/skills/scenarios",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "skill_scenarios", "OneToMany", { column: "skillId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    return router;
}
