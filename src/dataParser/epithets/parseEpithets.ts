import * as fs from "node:fs";
import type { TEpithet } from "../../types/dataParser/epithets/epithets.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import { PATHS } from "../../variables/globals.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "../../variables/dataParserTables/epithets/epithetTables.js";
import { parseEpithetConditions } from "./parseEpithetConditions.js";
import { parseEpithetNames } from "./parseEpithetNames.js";

export function parseEpithets(): void {
	const filePath = `${PATHS.webScrapper.epithets}/epithets.json`;
	if (!fs.existsSync(filePath)) return;

	const epithets: Epithet[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

	for (const epithet of epithets) {
		const parsedEpithet: TEpithet = {
			id: `epithet-${epithetTables.tables.epithets.rows.length}`,
			epithetId: epithet.id,
			iconImageId: InsertImage(null, epithet.icon.name, epithet.icon.path, epithet.icon.url),
			dispOrder: epithet.dispOrder,
			rank: epithet.rank,
			char: epithet.char ?? null,
			scenario: epithet.scenario ?? null
		};

		parseEpithetNames(epithet);
		parseEpithetConditions(epithet);

		insertToTable(epithetTables.tables.epithets, parsedEpithet.id, parsedEpithet);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.epithets}/epithets.json`, JSON.stringify(epithetTables, null, 2));
}
