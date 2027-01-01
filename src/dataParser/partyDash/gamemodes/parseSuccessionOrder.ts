import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";

export function parseSuccessionOrder(entries: string[], gameplayId: string): void {
	for (const content of entries) {
		const row = {
			id: `succession_order-${gamemodesTables.tables.successionOrders.rows.length}`,
			gameplayId,
			content
		};

		insertToTable(gamemodesTables.tables.successionOrders, row.id, row);
	}
}
