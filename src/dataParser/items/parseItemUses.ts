import type { TItemUse } from "../../types/dataParser/items/items.js";
import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "../../variables/dataParserTables/items/itemsTables.js";

export function parseItemUses(itemTableId: string, item: Item): void {
	if (!item.uses) return;

	for (const use of item.uses) {
		const row: TItemUse = {
			id: `item_use-${itemTables.tables.itemUses.rows.length}`,
			itemTableId,
			use
		};

		insertToTable(itemTables.tables.itemUses, row.id, row);
	}
}
