import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

export function supportsRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/supports",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const row = database.prepare(`select supportId from support_names where en = ?`).get(String(req.query.name)) as { supportId: string } | undefined;
                if (!row) {
                    return res.status(404).json({ error: "support not found" });
                }
                const data = parseTableToObject(database, "supports", "OneToONe", { column: "id", value: row.supportId });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "supports", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            const options = getQueryOptions(req, ["id", "supportId", "rarity", "type", "character", "cardIdentificator", "names", "titles", "portraitImage"]);
            res.status(200).json(parseTableToObject(database, "supports", "OneToMany", undefined, options));
        })
    );

    router.get(
        "/supports/effects",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "support_effect_levels", "OneToMany", { column: "supportId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/supports/events",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "support_event_sections", "OneToMany", { column: "supportId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/supports/statGains",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "support_stat_gain_blocks", "OneToMany", { column: "supportId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/supports/hintSkills",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "support_hint_skills", "OneToMany", { column: "supportId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    return router;
}
