import type { TItemDescription } from "../../types/dataParser/items/items.js";
import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "../../variables/dataParserTables/items/itemsTables.js";

export function parseItemDescriptions(itemTableId: string, item: Item): void {
	const row: TItemDescription = {
		id: `item_description-${itemTables.tables.itemDescriptions.rows.length}`,
		itemTableId,
		en: item.description.enDescription,
		enGl: item.description.enGlDescription,
		jp: item.description.jpDescription,
		ko: item.description.koDescription,
		tw: item.description.twDescription
	};

	insertToTable(itemTables.tables.itemDescriptions, row.id, row);
}

