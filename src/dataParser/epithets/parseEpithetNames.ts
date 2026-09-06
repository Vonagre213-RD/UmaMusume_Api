import type { Epithet } from "../../types/epithets/epithet.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "./epithetTables.js";

export function parseEpithetNames(epithet: Epithet): void {
    const row = {
        id: `epithet_name-${epithetTables.epithetNames.rows.length}`,
        epithetId: `epithet-${epithetTables.epithets.rows.length}`,
        en: epithet.names.en,
        jp: epithet.names.jp
    };

    insertToTable(epithetTables.epithetNames, row.id, row);
}
