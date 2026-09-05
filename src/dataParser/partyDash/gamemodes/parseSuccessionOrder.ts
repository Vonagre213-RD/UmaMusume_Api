import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";

export function parseSuccessionOrder(
	entries: string[],
	gameplayId: string,
): void {
	for (const content of entries) {
		const row = {
			id: `succession_order-${gamemodesTables.successionOrders.rows.length}`,
			gameplayId,
			content,
		};

		insertToTable(gamemodesTables.successionOrders, row.id, row);
	}
}
