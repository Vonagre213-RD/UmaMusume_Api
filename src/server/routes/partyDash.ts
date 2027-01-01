import type { DatabaseSync } from "node:sqlite";
import { Router } from "express";
import asynchandler from "../middleware/asynchandler.js";
import parseTableToObject from "../helpers/ParseTablesToObject.js";
import { getQueryOptions } from "../helpers/getQueryOptions.js";

export function partyDashRoutes(database: DatabaseSync) {
    const router = Router();

    router.get(
        "/partyDash",
        asynchandler((req, res) => {
            if (req.query.id !== undefined) {
                const data = parseTableToObject(database, "party_dashes", "OneToONe", { column: "id", value: String(req.query.id) });
                return res.status(200).json(data);
            }
            res.status(200).json(parseTableToObject(database, "party_dashes", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    router.get(
        "/partyDash/mainPage",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "party_dash_main_pages", "OneToONe", { column: "partyDashId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/stories",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "stories", "OneToMany", { column: "partyDashId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/story",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "stories", "OneToONe", { column: "id", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/teams",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "teams", "OneToMany", { column: "partyDashId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/team",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "teams", "OneToONe", { column: "name", value: String(req.query.name ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/characters",
        asynchandler((req, res) => {
            res.status(200).json(parseTableToObject(database, "team_members", "OneToMany", undefined, getQueryOptions(req)));
        })
    );

    router.get(
        "/partyDash/character",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "team_members", "OneToONe", { column: "name", value: String(req.query.name ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/gamemodes",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "grand_prixes", "OneToMany", { column: "partyDashId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    router.get(
        "/partyDash/story/transcript",
        asynchandler((req, res) => {
            const id = String(req.query.id ?? "");
            res.status(200).json({
                blocks: parseTableToObject(database, "story_transcript_blocks", "OneToMany", { column: "storyId", value: id }),
                lineBlocks: parseTableToObject(database, "story_transcript_line_blocks", "OneToMany", { column: "storyId", value: id }),
                episodes: parseTableToObject(database, "story_episodes", "OneToMany", { column: "storyId", value: id })
            });
        })
    );

    router.get(
        "/partyDash/prologue",
        asynchandler((req, res) => {
            const data = parseTableToObject(database, "prologue_stories", "OneToONe", { column: "partyDashId", value: String(req.query.id ?? "") });
            res.status(200).json(data);
        })
    );

    return router;
}
