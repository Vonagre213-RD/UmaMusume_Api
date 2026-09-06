import type { Race } from "../../types/races/race.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { raceTables } from "./raceTables.js";

export function parseRaceNames(race: Race): string {
    const row = {
        id: `race_name-${raceTables.raceNames.rows.length}`,
        raceId: `race-${raceTables.races.rows.length}`,
        en: race.names.en,
        jp: race.names.jp
    };

    return insertToTable(raceTables.raceNames, row.id, row);
}
