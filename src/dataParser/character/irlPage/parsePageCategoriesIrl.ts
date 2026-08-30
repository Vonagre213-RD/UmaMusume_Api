import type { IrlPage } from "../../../types/models/irl_page/irl_page.js";
import type { TIrlPageCategory } from "../../../types/dataParser/character/irlPage/irlPageCategory.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parsePageCategoriesIrl(page: IrlPage): void {
    const categories = page.categories;

    if (categories) {
        for (const category of categories) {
            const row: TIrlPageCategory = {
                irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
                name: category,
                id: `irl_page_categories-${irlPageTables.irlPageCategories.rows.length}`
            };

            insertToTable<TIrlPageCategory>(irlPageTables.irlPageCategories, row.id, row);
        }
    }
}
