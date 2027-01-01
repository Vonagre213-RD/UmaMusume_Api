import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";

export function searchRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/search",
        asynchandler((req, res) => {
            const like = `%${String(req.query.q ?? "")}%`;

            const results = [
                ...search(database, `select id, name from characters where name like ?`, like, "character"),
                ...search(database, `select id, traineeName as name from trainees where traineeName like ?`, like, "trainee"),
                ...search(database, `select supportId as id, en as name from support_names where en like ?`, like, "support"),
                ...search(database, `select skillId as id, enName as name from skill_names where enName like ?`, like, "skill"),
                ...search(database, `select itemTableId as id, en as name from item_names where en like ?`, like, "item"),
                ...search(database, `select epithetId as id, en as name from epithet_names where en like ?`, like, "epithet"),
                ...search(database, `select raceId as id, en as name from race_names where en like ?`, like, "race"),
                ...search(database, `select id, name from scenarios where name like ?`, like, "scenario"),
                ...search(database, `select id, name from teams where name like ?`, like, "team"),
                ...search(database, `select id, name from horses where name like ?`, like, "horse")
            ];

            res.status(200).json(results);
        })
    );

    return router;
}

function search(database: DatabaseSync, query: string, like: string, section: string) {
    const rows = database.prepare(query).all(like) as { id: string; name: string }[];
    return rows.map((row) => ({ section, id: row.id, name: row.name }));
}
