import type { Race } from "../../types/races/race.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { raceTables } from "../../variables/dataParserTables/races/raceTables.js";

export function parseRaceNames(race: Race): string {
	const row = {
		id: `race_name-${raceTables.tables.raceNames.rows.length}`,
		raceId: `race-${raceTables.tables.races.rows.length}`,
		en: race.names.en,
		jp: race.names.jp
	};

	return insertToTable(raceTables.tables.raceNames, row.id, row);
}
