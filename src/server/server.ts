import express from "express";
import sqlite from "node:sqlite";
import { charactersRoutes } from "./routes/characters.js";
import { PATHS } from "../variables/globals.js";
import { error } from "../types/result.js";

export default function server() {
    const database = new sqlite.DatabaseSync(`${PATHS.databasePaths.database}/database.sqlite`);
    const app = express();
    const PORT = 4208;

    app.use(express.json());

    app.get("/tables", (req, res) => {
        try {
            const { tableName, limit } = req.body;

            const rows = database.prepare(`SELECT * FROM ${tableName} LIMIT ?`).all(limit);

            return res.status(201).json(rows);
        } catch (err) {
            console.log("aa")
            return res.status(401).json(error(err));
        }
    });

    app.get("/", (_req, res) => {
        res.send("Hi");
    });

    app.use("/", charactersRoutes(database, app));
    app.listen(PORT, () => {
        console.log(`server opened in localhost:${PORT}`);
    });
}
