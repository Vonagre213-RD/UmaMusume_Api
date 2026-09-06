import type { TTable } from "../character/mainPage/tables.js";
import type {
	TRace,
	TRaceName,
} from "../../types/dataParser/races/races.js";

export type RaceTableType = {
	races: TTable<TRace>;
	raceNames: TTable<TRaceName>;
};

export const raceTables: RaceTableType = {
	races: { rows: [], index: new Map(), sqlTableName: "races" },
	raceNames: { rows: [], index: new Map(), sqlTableName: "race_names" },
};
