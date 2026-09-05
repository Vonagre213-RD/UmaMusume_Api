import type { TPageCategory } from "../../../types/dataParser/character/mainPage/categories.js";
import { mainPageTables } from "../../character/mainPage/mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { storyTables } from "./storyTables.js";

export function parsePrologueCategories(categories: string[]): void {
	for (const category of categories) {
		const row: TPageCategory = {
			id: `page_categories-${mainPageTables.pageCategories.rows.length}`,
			mainPageId: `story-${storyTables.stories.rows.length}`,
			name: category
		};

		insertToTable(mainPageTables.pageCategories, row.id, row);
	}
}