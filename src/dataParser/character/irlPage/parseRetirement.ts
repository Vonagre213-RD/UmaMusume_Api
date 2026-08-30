import type { TRetirement } from "../../../types/dataParser/character/irlPage/retirement.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseRetirement(list: string[]): void {
    for (const content of list) {
        const row: TRetirement = {
            id: `retirement-${irlPageTables.retirements.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.retirements, row.id, row);
    }
}
