import type { THonor } from "../../../types/dataParser/character/irlPage/honors.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseHonors(list: string[]): void {
    for (const content of list) {
        const row: THonor = {
            id: `honor-${irlPageTables.honors.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.honors, row.id, row);
    }
}
