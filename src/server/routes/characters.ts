import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

const characterFullSelect = ["id", "name", "franchise", "mainPage", "galleryPage", "irlPage", "partyDashCharacter", "infoBoxes"];

export function charactersRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/characters",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const options = getQueryOptions(req, characterFullSelect);
                const data = parseTableToObject(database, "characters", "OneToONe", { column: "name", value: String(req.query.name) }, options);
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const options = getQueryOptions(req, characterFullSelect);
                const data = parseTableToObject(database, "characters", "OneToONe", { column: "id", value: String(req.query.id) }, options);
                return res.status(200).json(data);
            }
            const options = getQueryOptions(req, ["id", "name", "franchise"]);
            res.status(200).json(parseTableToObject(database, "characters", "OneToMany", undefined, options));
        })
    );

    router.get(
        "/characters/franchises",
        asynchandler((_req, res) => {
            const rows = database.prepare(`select distinct franchise from characters`).all() as { franchise: string }[];
            res.status(200).json(rows.map((row) => row.franchise));
        })
    );

    router.get(
        "/characters/franchise",
        asynchandler((req, res) => {
            const options = getQueryOptions(req, ["id", "name", "franchise"]);
            const data = parseTableToObject(database, "characters", "OneToMany", { column: "franchise", value: String(req.query.name ?? "") }, options);
            res.status(200).json(data);
        })
    );

    router.get(
        "/characters/gallery",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "gallery_pages", "OneToONe", { column: "characterId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/characters/gallery/section",
        asynchandler((req, res) => {
            const section = database
                .prepare(`select id from gallery_sections where sectionName = ? and galleryPageId = (select id from gallery_pages where characterId = ?)`)
                .get(String(req.query.section ?? ""), String(req.query.id ?? "")) as { id: string } | undefined;

            if (!section) {
                return res.status(404).json({ error: "gallery section not found" });
            }

            const data = parseTableToObject(database, "gallery_sections", "OneToONe", { column: "id", value: section.id });
            res.status(200).json(data);
        })
    );

    router.get(
        "/characters/irl",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "irl_pages", "OneToONe", { column: "characterId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/characters/pedigree",
        asynchandler((req, res) => {
            const row = database.prepare(`select horseId from irl_pages where characterId = ?`).get(String(req.query.id ?? "")) as { horseId: string | null } | undefined;

            if (!row?.horseId) {
                return res.status(404).json({ error: "pedigree not found" });
            }

            res.status(200).json(buildPedigree(database, String(row.horseId)));
        })
    );

    return router;
}

function buildPedigree(database: DatabaseSync, horseId: string, depth = 0): object | null {
    if (!horseId || depth > 5) {
        return null;
    }

    const horse = database.prepare(`select id, name, country, sireId, damId from horses where id = ?`).get(horseId) as
        | { id: string; name: string; country: string; sireId: string | null; damId: string | null }
        | undefined;

    if (!horse) {
        return null;
    }

    return {
        id: horse.id,
        name: horse.name,
        country: horse.country,
        sire: buildPedigree(database, String(horse.sireId ?? ""), depth + 1),
        dam: buildPedigree(database, String(horse.damId ?? ""), depth + 1)
    };
}
