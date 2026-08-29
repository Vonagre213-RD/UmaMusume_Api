import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TExternalLinks } from "../../../types/dataParser/character/mainPage/externalLinks.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseExternalLinks(mainPage: CharacterMainPage): void {
    if (mainPage.externalLinks) {
        for (const link of mainPage.externalLinks) {
            const row: TExternalLinks = {
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                text: link,
                id: `external_link-${mainPageTables.externalLinks.rows.length}`
            };

            insertToTable<TExternalLinks>(mainPageTables.externalLinks, row.id, row);
        }
    }
}
