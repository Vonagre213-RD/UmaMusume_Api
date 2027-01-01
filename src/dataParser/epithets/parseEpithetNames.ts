import type { TEpithetName } from "../../types/dataParser/epithets/epithets.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "../../variables/dataParserTables/epithets/epithetTables.js";

export function parseEpithetNames(epithet: Epithet): void {
	const row: TEpithetName = {
		id: `epithet_name-${epithetTables.tables.epithetNames.rows.length}`,
		epithetId: `epithet-${epithetTables.tables.epithets.rows.length}`,
		en: epithet.names.en,
		enGl: epithet.names.enGl,
		jp: epithet.names.jp,
		ko: epithet.names.ko,
		tw: epithet.names.tw
	};

	insertToTable(epithetTables.tables.epithetNames, row.id, row);
}
