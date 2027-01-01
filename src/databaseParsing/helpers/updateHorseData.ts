import * as fs from "node:fs";
import type { DatabaseSync } from "node:sqlite";
import type { IrlPageTableType } from "../../variables/dataParserTables/character/irlPageTables.js";
import { PATHS } from "../../variables/globals.js";

export function updateHorseData(database: DatabaseSync): void {
    const irlPagePath = `${PATHS.parsedPaths.characters}/irlPage.json`;
    if (!fs.existsSync(irlPagePath)) {
        return;
    }

    const irlPage: IrlPageTableType = JSON.parse(fs.readFileSync(irlPagePath, "utf8"));

    for (const horse of irlPage.tables.horses.rows) {
        database.prepare(`UPDATE horses SET sireId = ? WHERE id = ?`).run(horse.sireId, horse.id);
        database.prepare(`UPDATE horses SET damId = ? WHERE id = ?`).run(horse.damId, horse.id);
    }
}

