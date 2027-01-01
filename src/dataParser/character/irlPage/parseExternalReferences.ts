import type { TExternalReference } from "../../../types/dataParser/character/irlPage/externalReferences.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseExternalReferences(list: string[]): void {
	for (const content of list) {
		const row: TExternalReference = {
			id: `external_reference-${irlPageTables.tables.externalReferences.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			content
		};

		insertToTable(irlPageTables.tables.externalReferences, row.id, row);
	}
}
