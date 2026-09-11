import * as fs from "node:fs";
import sqlite, { type DatabaseSync } from "node:sqlite";
import chalk from "chalk";
import type { ICharacterTables } from "../dataParser/character/characterTables.js";
import type { IIrlPageTables } from "../dataParser/character/irlPage/irlPageTables.js";
import type { TTeamMember } from "../types/dataParser/partyDash/teams/team.js";
import { createTableQueries } from "../variables/createTableQueries.js";
import { PATHS } from "../variables/globals.js";
import type { QueryType } from "./databaseParser.js";

export default function createDatabase() {
    fs.writeFileSync(`${PATHS.databasePaths.database}/database.sqlite`, "");

    const data: QueryType[] = JSON.parse(fs.readFileSync(`${PATHS.databasePaths.queries}/queries.json`, "utf8"));

    const database = new sqlite.DatabaseSync(`${PATHS.databasePaths.database}/database.sqlite`);

    for (const table of createTableQueries) {
        database.exec(table);
    }

    database.exec("BEGIN TRANSACTION")
    for (const query of data) {
        console.log("[===============]")
        console.log(`query string: ${query.query}`);
        console.log(`queryData: ${query.values}`)
        console.log("[===============]")
        database.prepare(query.query).run(...query.values);
    }

    database.exec("COMMIT")
    updateHorseData(database);
    updateCharactersData(database);
}

function updateHorseData(database: DatabaseSync) {
    const irlPage: IIrlPageTables = JSON.parse(fs.readFileSync(`${PATHS.parsedPaths.characters}/irlPage.json`, "utf8"));

    for (const horse of irlPage.tables.horses.rows) {
        database.prepare(`UPDATE horses SET sireId = ? WHERE id = ?`).run(horse.sireId, horse.id);
        database.prepare(`UPDATE horses SET damId = ? WHERE id = ?`).run(horse.damId, horse.id);
    }
}

function updateCharactersData(database: DatabaseSync) {
    const characters: ICharacterTables = JSON.parse(fs.readFileSync(`${PATHS.parsedPaths.characters}/characters.json`, "utf8"));

    for (const character of characters.tables.characters.rows) {
        const query = `SELECT * FROM team_members where name = ?`;

        const partyDashCharacter = database.prepare(query).get(character.name) as TTeamMember;

        if (!partyDashCharacter) {
            continue;
        }
        database.prepare(`UPDATE characters set partyDashCharacterId = ? where id = ?`).run(partyDashCharacter.id, character.id);
    }
}
