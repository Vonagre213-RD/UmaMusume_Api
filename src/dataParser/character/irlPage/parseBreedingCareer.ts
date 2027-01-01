import type { TBreedingCareer } from "../../../types/dataParser/character/irlPage/breedingCareer.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseBreedingCareer(list: string[]): void {
	for (const content of list) {
		const row: TBreedingCareer = {
			id: `breeding_career-${irlPageTables.tables.breedingCareers.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.breedingCareers, row.id, row);
	}
}
