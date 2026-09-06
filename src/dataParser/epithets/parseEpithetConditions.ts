import type { Epithet } from "../../types/epithets/epithet.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "./epithetTables.js";

export function parseEpithetConditions(epithet: Epithet): void {
    for (const condition of epithet.conditions) {
        const row = {
            id: `epithet_condition-${epithetTables.epithetConditions.rows.length}`,
            epithetId: `epithet-${epithetTables.epithets.rows.length}`,
            condition
        };

        insertToTable(epithetTables.epithetConditions, row.id, row);
    }
}
