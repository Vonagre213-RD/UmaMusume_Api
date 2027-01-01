import type { TExternalLinks } from "../../../types/dataParser/character/mainPage/externalLinks.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseExternalLinks(mainPage: CharacterMainPage): void {
	if (mainPage.externalLinks) {
		for (const link of mainPage.externalLinks) {
			const row: TExternalLinks = {
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				text: link,
				id: `external_link-${mainPageTables.tables.externalLinks.rows.length}`
			};

			insertToTable<TExternalLinks>(mainPageTables.tables.externalLinks, row.id, row);
		}
	}
}
