import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TEventAppearances } from "../../../types/dataParser/character/mainPage/appearance.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseEventAppearances(mainPage: CharacterMainPage): void {
    if (mainPage.eventAppearances) {
        for (const eventAppearance of mainPage.eventAppearances) {
            const eventAppearanceEntry: TEventAppearances = {
                id: `event_appearance-${mainPageTables.eventAppearances.rows.length}`,
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                text: eventAppearance
            };

            insertToTable<TEventAppearances>(mainPageTables.eventAppearances, eventAppearanceEntry.id, eventAppearanceEntry);
        }
    }
}
