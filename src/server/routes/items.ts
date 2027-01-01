import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

export function itemsRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/items",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const row = database.prepare(`select itemTableId from item_names where en = ?`).get(String(req.query.name)) as { itemTableId: string } | undefined;
                if (!row) {
                    return res.status(404).json({ error: "item not found" });
                }
                const data = parseTableToObject(database, "items", "OneToONe", { column: "id", value: row.itemTableId });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "items", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            res.status(200).json(parseTableToObject(database, "items", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    router.get(
        "/items/uses",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "item_uses", "OneToMany", { column: "itemTableId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/items/howToGet",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "item_how_to_gets", "OneToMany", { column: "itemTableId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    return router;
}
