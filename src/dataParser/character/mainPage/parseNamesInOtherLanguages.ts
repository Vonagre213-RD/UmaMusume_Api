import type { TNameInOtherLanguage, TNameNote } from "../../../types/dataParser/character/mainPage/names.js";
import type { CharacterMainPage } from "../../../types/models/character.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { mainPageTables } from "../../../variables/dataParserTables/character/mainPageTables.js";

export function parseNamesInOtherLanguages(mainPage: CharacterMainPage): void {
	if (mainPage.namesInOtherLanguages) {
		for (const name of mainPage.namesInOtherLanguages) {
			const nameRow: TNameInOtherLanguage = {
				mainPageId: `main_page-${mainPageTables.tables.mainPages.rows.length}`,
				language: name.language,
				meaning: name.meaning,
				name: name.name,
				id: `name_in_other_language-${mainPageTables.tables.namesInOtherLanguages.rows.length}`
			};

			insertToTable<TNameInOtherLanguage>(mainPageTables.tables.namesInOtherLanguages, nameRow.id, nameRow);

			for (const note of name.notes) {
				const nameNote: TNameNote = {
					nameInOtherLanguageId: nameRow.id,
					note,
					id: `name_note-${mainPageTables.tables.nameNotes.rows.length}`
				};

				insertToTable<TNameNote>(mainPageTables.tables.nameNotes, nameNote.id, nameNote);
			}
		}
	}
}
