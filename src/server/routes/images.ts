import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

export function imagesRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/images",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const data = parseTableToObject(database, "basic_images", "OneToONe", { column: "name", value: String(req.query.name) });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "basic_images", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            res.status(200).json(parseTableToObject(database, "basic_images", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    return router;
}
