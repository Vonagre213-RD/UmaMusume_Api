import type { CharacterMainPage } from "../../types/models/character.js";
import type { IrlPage } from "../../types/models/irl_page/irl_page.js";
import type { TPageCategory } from "../../types/dataParser/character/mainPage/categories.js";
import { mainPageTables } from "../character/mainPage/mainPageTables.js";
import { insertToTable } from "./insertToTable.js";

export function parsePageCategories(page: CharacterMainPage | IrlPage): void {
    const categories = (page as CharacterMainPage).pageCategories ?? (page as IrlPage).categories;

    if (categories) {
        for (const category of categories) {
            const row: TPageCategory = {
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                name: category,
                id: `page_categories-${mainPageTables.pageCategories.rows.length}`
            };

            insertToTable<TPageCategory>(mainPageTables.pageCategories, row.id, row);
        }
    }
}
