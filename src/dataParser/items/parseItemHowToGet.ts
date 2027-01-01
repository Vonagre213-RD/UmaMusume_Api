import type { TItemHowToGet } from "../../types/dataParser/items/items.js";
import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "../../variables/dataParserTables/items/itemsTables.js";

export function parseItemHowToGet(itemTableId: string, item: Item): void {
	if (!item.howToGet) return;

	for (const method of item.howToGet) {
		const row: TItemHowToGet = {
			id: `item_how_to_get-${itemTables.tables.itemHowToGets.rows.length}`,
			itemTableId,
			method
		};

		insertToTable(itemTables.tables.itemHowToGets, row.id, row);
	}
}
