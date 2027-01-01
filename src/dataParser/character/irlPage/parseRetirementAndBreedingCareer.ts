import type { TRetirementAndBreedingCareer } from "../../../types/dataParser/character/irlPage/retirementAndBreedingCareer.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseRetirementAndBreedingCareer(list: string[]): void {
	for (const content of list) {
		const row: TRetirementAndBreedingCareer = {
			id: `retirement_and_breeding_career-${irlPageTables.tables.retirementAndBreedingCareers.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.retirementAndBreedingCareers, row.id, row);
	}
}
