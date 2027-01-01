import type { TEpithetCondition } from "../../types/dataParser/epithets/epithets.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { epithetTables } from "../../variables/dataParserTables/epithets/epithetTables.js";

export function parseEpithetConditions(epithet: Epithet): void {
	const row: TEpithetCondition = {
		id: `epithet_condition-${epithetTables.tables.epithetConditions.rows.length}`,
		epithetId: `epithet-${epithetTables.tables.epithets.rows.length}`,
		en: epithet.conditions.en.join("//"),
		enGl: epithet.conditions.enGl,
		jp: epithet.conditions.jp,
		ko: epithet.conditions.ko,
		tw: epithet.conditions.tw
	};

	insertToTable(epithetTables.tables.epithetConditions, row.id, row);
}
