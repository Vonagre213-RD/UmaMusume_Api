import type { TRetirement } from "../../../types/dataParser/character/irlPage/retirement.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseRetirement(list: string[]): void {
	for (const content of list) {
		const row: TRetirement = {
			id: `retirement-${irlPageTables.tables.retirements.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.retirements, row.id, row);
	}
}
