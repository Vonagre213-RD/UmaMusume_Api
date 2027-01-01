import type { TIrlPageCategory } from "../../../types/dataParser/character/irlPage/irlPageCategory.js";
import type { IrlPage } from "../../../types/models/irl_page/irl_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { irlPageTables } from "../../../variables/dataParserTables/character/irlPageTables.js";

export function parsePageCategoriesIrl(page: IrlPage): void {
	const categories = page.categories;

	if (categories) {
		for (const category of categories) {
			const row: TIrlPageCategory = {
				irlPageId: `irl_page-${irlPageTables.tables.irlPages.rows.length}`,
				name: category,
				id: `irl_page_categories-${irlPageTables.tables.irlPageCategories.rows.length}`
			};

			insertToTable<TIrlPageCategory>(irlPageTables.tables.irlPageCategories, row.id, row);
		}
	}
}
