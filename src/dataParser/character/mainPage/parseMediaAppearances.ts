import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TMediaAppearanceEntry, TMediaAppearanceParagraph } from "../../../types/dataParser/character/mainPage/media.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseMediaAppearances(mainPage: CharacterMainPage): void {
    if (mainPage.mediaAppearances) {
        for (const mediaAppearance of mainPage.mediaAppearances) {
            const mediaAppearanceEntry: TMediaAppearanceEntry = {
                id: `media_appearance-${mainPageTables.mediaAppearanceEntries.rows.length}`,
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                media: mediaAppearance.media
            };

            insertToTable<TMediaAppearanceEntry>(mainPageTables.mediaAppearanceEntries, mediaAppearanceEntry.id, mediaAppearanceEntry);

            for (const appearance of mediaAppearance.appearances) {
                const paragraph: TMediaAppearanceParagraph = {
                    id: `media_appearance_paragraph-${mainPageTables.mediaAppearanceParagraphs.rows.length}`,
                    mediaAppearanceEntryId: mediaAppearanceEntry.id,
                    text: appearance
                };

                insertToTable<TMediaAppearanceParagraph>(mainPageTables.mediaAppearanceParagraphs, paragraph.id, paragraph);
            }
        }
    }
}
