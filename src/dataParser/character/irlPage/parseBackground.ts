import type { TBackground } from "../../../types/dataParser/character/irlPage/background.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseBackground(list: string[]): void {
	for (const content of list) {
		const row: TBackground = {
			id: `background-${irlPageTables.tables.backgrounds.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.backgrounds, row.id, row);
	}
}
