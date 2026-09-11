import type { Epithet } from "../../types/epithets/epithet.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "./epithetTables.js";

export function parseEpithetNames(epithet: Epithet): void {
	const row = {
		id: `epithet_name-${epithetTables.tables.epithetNames.rows.length}`,
		epithetId: `epithet-${epithetTables.tables.epithets.rows.length}`,
		en: epithet.names.en,
		jp: epithet.names.jp
	};

	insertToTable(epithetTables.tables.epithetNames, row.id, row);
}
