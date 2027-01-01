import type { TPrologueCategory } from "../../../types/dataParser/partyDash/stories/story.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "../../../variables/dataParserTables/partyDash/storyTables.js";

export function parsePrologueCategories(categories: string[], prologueStoryId: string): void {
	for (const category of categories) {
		const row: TPrologueCategory = {
			id: `prologue_category-${storyTables.tables.prologueCategories.rows.length}`,
			prologueStoryId,
			name: category
		};

		insertToTable(storyTables.tables.prologueCategories, row.id, row);
	}
}
