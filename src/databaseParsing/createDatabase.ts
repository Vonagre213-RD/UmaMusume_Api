import * as fs from "node:fs";
import sqlite from "node:sqlite";
import { createIndexQueries, createTableQueries } from "../variables/createTableQueries.js";
import { PATHS } from "../variables/globals.js";
import type { QueryType } from "../types/database/query.js";
import { updateCharactersData } from "./helpers/updateCharactersData.js";
import { updateHorseData } from "./helpers/updateHorseData.js";

export default function createDatabase() {
    const queriesPath = `${PATHS.databasePaths.queries}/queries.json`;
    if (!fs.existsSync(queriesPath)) {
        return;
    }

    fs.writeFileSync(`${PATHS.databasePaths.database}/database.sqlite`, "");

    const data: QueryType[] = JSON.parse(fs.readFileSync(queriesPath, "utf8"));

    const database = new sqlite.DatabaseSync(`${PATHS.databasePaths.database}/database.sqlite`);
    try {
        database.exec("PRAGMA foreign_keys = OFF;");

        for (const table of createTableQueries) {
            database.exec(table);
        }

        database.exec("BEGIN TRANSACTION")
        for (const query of data) {

            database.prepare(query.query).run(...query.values);
        }

        database.exec("COMMIT")
        for (const indexQuery of createIndexQueries) {
            database.exec(indexQuery);
        }
        updateHorseData(database);
        updateCharactersData(database);
        database.exec("PRAGMA foreign_keys = ON;");
    } finally {
        database.close();
    }
}
