import type { TRace, TRaceName } from "../../types/dataParser/races/races.js";
import type { TTable, TTablesContainer } from "../character/mainPage/tables.js";

export type RaceTableType = TTablesContainer & {
	tables: {
		races: TTable<TRace>;
		raceNames: TTable<TRaceName>;
	};
};

export const raceTables: RaceTableType = {
	sectionName: "races",
	tables: {
		races: { rows: [], index: new Map(), sqlTableName: "races", order: 0 },
		raceNames: { rows: [], index: new Map(), sqlTableName: "race_names", order: 1 }
	}
};
