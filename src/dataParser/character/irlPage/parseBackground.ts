import type { TBackground } from "../../../types/dataParser/character/irlPage/background.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseBackground(list: string[]): void {
    for (const content of list) {
        const row: TBackground = {
            id: `background-${irlPageTables.backgrounds.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.backgrounds, row.id, row);
    }
}
