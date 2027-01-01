import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

export function traineesRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/trainees",
        asynchandler((req, res) => {
            if (req.query.name !== undefined) {
                const data = parseTableToObject(database, "trainees", "OneToONe", { column: "traineeName", value: String(req.query.name) });
                return res.status(200).json(data);
            }
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "trainees", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            const options = getQueryOptions(req, ["id", "cardId", "charId", "stars", "event", "variantName", "traineeName", "names", "titles", "portraitImage", "avatarImage"]);
            res.status(200).json(parseTableToObject(database, "trainees", "OneToMany", undefined, options));
        })
    );

    router.get(
        "/trainees/skills",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "trainee_skills", "OneToMany", { column: "traineeId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/trainees/objectives",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "trainee_objectives", "OneToMany", { column: "traineeId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/trainees/evolutions",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "trainee_evolutions", "OneToMany", { column: "traineeId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/trainees/aptitudes",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "trainee_aptitudes", "OneToONe", { column: "traineeId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/trainees/stats",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "trainee_initial_stats_by_star_level", "OneToMany", {
                column: "traineeId",
                value: String(req.query.id ?? "")
            });
            res.status(200).json(data);
        })
    );

    return router;
}
