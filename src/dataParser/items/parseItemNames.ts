import type { TItemName } from "../../types/dataParser/items/items.js";
import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "../../variables/dataParserTables/items/itemsTables.js";

export function parseItemNames(itemTableId: string, item: Item): void {
	const row: TItemName = {
		id: `item_name-${itemTables.tables.itemNames.rows.length}`,
		itemTableId,
		en: item.names.enName,
		enGl: item.names.enGlName,
		jp: item.names.jpName,
		ko: item.names.koName,
		tw: item.names.twName
	};

	insertToTable(itemTables.tables.itemNames, row.id, row);
}
