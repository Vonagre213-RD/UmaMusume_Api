import type { CharacterMainPage } from "../../../types/models/character.js";
import type { TNameInOtherLanguage, TNameNote } from "../../../types/dataParser/character/mainPage/names.js";
import { mainPageTables } from "./mainPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseNamesInOtherLanguages(mainPage: CharacterMainPage): void {
    if (mainPage.namesInOtherLanguages) {
        for (const name of mainPage.namesInOtherLanguages) {
            const nameRow: TNameInOtherLanguage = {
                mainPageId: `main_page-${mainPageTables.mainPages.rows.length}`,
                language: name.language,
                meaning: name.meaning,
                name: name.name,
                id: `name_in_other_language-${mainPageTables.namesInOtherLanguages.rows.length}`
            };

            insertToTable<TNameInOtherLanguage>(mainPageTables.namesInOtherLanguages, nameRow.id, nameRow);

            for (const note of name.notes) {
                const nameNote: TNameNote = {
                    nameInOtherLanguageId: nameRow.id,
                    note,
                    id: `name_note-${mainPageTables.nameNotes.rows.length}`
                };

                insertToTable<TNameNote>(mainPageTables.nameNotes, nameNote.id, nameNote);
            }
        }
    }
}
