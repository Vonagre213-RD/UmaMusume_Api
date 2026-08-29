import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TPageCategory } from "../../../types/dataParser/character/mainPage/categories.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parsePageCategories(mainPage: CharacterMainPage): void {
    if (mainPage.pageCategories) {
        for (const category of mainPage.pageCategories) {
            const row: TPageCategory = {
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                name: category,
                id: `page_categories-${mainPageTables.pageCategories.rows.length}`
            };

            insertToTable<TPageCategory>(mainPageTables.pageCategories, row.id, row);
        }
    }
}
