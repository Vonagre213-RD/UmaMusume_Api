import type { TEventAppearances } from "../../../types/dataParser/character/mainPage/appearance.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseEventAppearances(mainPage: CharacterMainPage): void {
	if (mainPage.eventAppearances) {
		for (const eventAppearance of mainPage.eventAppearances) {
			const eventAppearanceEntry: TEventAppearances = {
				id: `event_appearance-${mainPageTables.tables.eventAppearances.rows.length}`,
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				text: eventAppearance
			};

			insertToTable<TEventAppearances>(mainPageTables.tables.eventAppearances, eventAppearanceEntry.id, eventAppearanceEntry);
		}
	}
}
