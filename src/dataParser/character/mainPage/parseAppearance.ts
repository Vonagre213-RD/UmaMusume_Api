import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TAppearanceParagraph } from "../../../types/dataParser/character/mainPage/appearance.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseAppearance(mainPage: CharacterMainPage): void {
    if (mainPage.appearance) {
        for (const paragraph of mainPage.appearance) {
            const row: TAppearanceParagraph = {
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                text: paragraph,
                id: `appearance_paragraph-${mainPageTables.appearanceParagraphs.rows.length}`
            };

            insertToTable<TAppearanceParagraph>(mainPageTables.appearanceParagraphs, row.id, row);
        }
    }
}
