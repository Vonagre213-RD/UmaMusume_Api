import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "./itemsTables.js";

export function parseItemNames(item: Item): void {
	const row = {
		id: `item_name-${itemTables.tables.itemNames.rows.length}`,
		itemTableId: `item-${item.id}`,
		en: item.names.en,
		jp: item.names.jp
	};

	insertToTable(itemTables.tables.itemNames, row.id, row);
}
