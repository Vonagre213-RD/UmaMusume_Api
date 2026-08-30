import type { TExternalReference } from "../../../types/dataParser/character/irlPage/externalReferences.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseExternalReferences(list: string[]): void {
    for (const content of list) {
        const row: TExternalReference = {
            id: `external_reference-${irlPageTables.externalReferences.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.externalReferences, row.id, row);
    }
}
