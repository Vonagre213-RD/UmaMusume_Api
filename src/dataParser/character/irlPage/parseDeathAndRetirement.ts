import type { TDeathAndRetirement } from "../../../types/dataParser/character/irlPage/deathAndRetirement.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseDeathAndRetirement(list: string[]): void {
	for (const content of list) {
		const row: TDeathAndRetirement = {
			id: `death_and_retirement-${irlPageTables.tables.deathAndRetirements.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.deathAndRetirements, row.id, row);
	}
}
