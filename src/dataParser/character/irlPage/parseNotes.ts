import type { TNote } from "../../../types/dataParser/character/irlPage/notes.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseNotes(list: string[]): void {
    for (const content of list) {
        const row: TNote = {
            id: `note-${irlPageTables.notes.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.notes, row.id, row);
    }
}
