import * as fs from "node:fs";
import type { TRace } from "../../types/dataParser/races/races.js";
import type { Race } from "../../types/races/race.js";
import { PATHS } from "../../variables/globals.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseRaceNames } from "./parseRaceNames.js";
import { raceTables } from "../../variables/dataParserTables/races/raceTables.js";

export function parseRaces(): void {
	const filePath = `${PATHS.webScrapper.races}/races.json`;
	if (!fs.existsSync(filePath)) return;

	const races: Race[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

	for (const race of races) {
		const parsedRace: TRace = {
			id: `race-${raceTables.tables.races.rows.length}`,
			iconImageId: InsertImage(null, race.icon.name, race.icon.path, race.icon.url),
			year: race.year,
			turn: race.turn,
			surface: race.surface,
			track: race.track,
			type: race.type,
			distance: race.distance,
			gradeImageId: InsertImage(null, race.gradeImage.name, race.gradeImage.path, race.gradeImage.url),
			grade: race.grade,
			direction: race.direction,
			raceNamesId: parseRaceNames(race)
		};

		insertToTable(raceTables.tables.races, parsedRace.id, parsedRace);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.races}/races.json`, JSON.stringify(raceTables, null, 2));
}
