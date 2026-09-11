import * as fs from "node:fs";
import type { TEpithet } from "../../types/dataParser/epithets/epithets.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import { PATHS } from "../../variables/globals.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "./epithetTables.js";
import { parseEpithetConditions } from "./parseEpithetConditions.js";
import { parseEpithetNames } from "./parseEpithetNames.js";

export function parseEpithets(): void {
	const epithets: Epithet[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.epithets}/epithets.json`, "utf-8"));

	for (const epithet of epithets) {
		const parsedEpithet: TEpithet = {
			id: `epithet-${epithetTables.tables.epithets.rows.length}`,
			iconImageId: InsertImage(null, epithet.icon.name, epithet.icon.path, epithet.icon.url),
			rank: epithet.rank
		};

		parseEpithetNames(epithet);
		parseEpithetConditions(epithet);

		insertToTable(epithetTables.tables.epithets, parsedEpithet.id, parsedEpithet);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.epithets}/epithets.json`, JSON.stringify(epithetTables, null, 2));
}
