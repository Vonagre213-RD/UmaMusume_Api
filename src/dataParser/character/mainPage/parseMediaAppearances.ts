import type { TMediaAppearanceEntry, TMediaAppearanceParagraph } from "../../../types/dataParser/character/mainPage/media.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseMediaAppearances(mainPage: CharacterMainPage): void {
	if (mainPage.mediaAppearances) {
		for (const mediaAppearance of mainPage.mediaAppearances) {
			const mediaAppearanceEntry: TMediaAppearanceEntry = {
				id: `media_appearance-${mainPageTables.tables.mediaAppearanceEntries.rows.length}`,
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				media: mediaAppearance.media
			};

			insertToTable<TMediaAppearanceEntry>(mainPageTables.tables.mediaAppearanceEntries, mediaAppearanceEntry.id, mediaAppearanceEntry);

			for (const appearance of mediaAppearance.appearances) {
				const paragraph: TMediaAppearanceParagraph = {
					id: `media_appearance_paragraph-${mainPageTables.tables.mediaAppearanceParagraphs.rows.length}`,
					mediaAppearanceEntryId: mediaAppearanceEntry.id,
					text: appearance
				};

				insertToTable<TMediaAppearanceParagraph>(mainPageTables.tables.mediaAppearanceParagraphs, paragraph.id, paragraph);
			}
		}
	}
}
