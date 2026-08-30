import type { TDeathAndRetirement } from "../../../types/dataParser/character/irlPage/deathAndRetirement.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseDeathAndRetirement(list: string[]): void {
    for (const content of list) {
        const row: TDeathAndRetirement = {
            id: `death_and_retirement-${irlPageTables.deathAndRetirements.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.deathAndRetirements, row.id, row);
    }
}
