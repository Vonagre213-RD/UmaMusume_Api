import type { THonor } from "../../../types/dataParser/character/irlPage/honors.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseHonors(list: string[]): void {
	for (const content of list) {
		const row: THonor = {
			id: `honor-${irlPageTables.tables.honors.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.honors, row.id, row);
	}
}
