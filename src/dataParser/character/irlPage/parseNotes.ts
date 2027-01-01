import type { TNote } from "../../../types/dataParser/character/irlPage/notes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parseNotes(list: string[]): void {
	for (const content of list) {
		const row: TNote = {
			id: `note-${irlPageTables.tables.notes.rows.length}`,
			irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
			description: content
		};

		insertToTable(irlPageTables.tables.notes, row.id, row);
	}
}
