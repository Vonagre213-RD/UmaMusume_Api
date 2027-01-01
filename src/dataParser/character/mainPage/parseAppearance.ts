import type { TAppearanceParagraph } from "../../../types/dataParser/character/mainPage/appearance.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseAppearance(mainPage: CharacterMainPage): void {
	if (mainPage.appearance) {
		for (const paragraph of mainPage.appearance) {
			const row: TAppearanceParagraph = {
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				text: paragraph,
				id: `appearance_paragraph-${mainPageTables.tables.appearanceParagraphs.rows.length}`
			};

			insertToTable<TAppearanceParagraph>(mainPageTables.tables.appearanceParagraphs, row.id, row);
		}
	}
}
