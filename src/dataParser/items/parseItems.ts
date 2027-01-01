import * as fs from "node:fs";
import type { TItem } from "../../types/dataParser/items/items.js";
import type { Item } from "../../types/items/item.js";
import { PATHS } from "../../variables/globals.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "../../variables/dataParserTables/items/itemsTables.js";
import { parseItemHowToGet } from "./parseItemHowToGet.js";
import { parseItemNames } from "./parseItemNames.js";
import { parseItemDescriptions } from "./parseItemDescriptions.js";
import { parseItemUses } from "./parseItemUses.js";

export function parseItems(): void {
	const filePath = `${PATHS.webScrapper.items}/items.json`;
	if (!fs.existsSync(filePath)) return;

	const items: Item[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

	for (const item of items) {
		const parsedItem: TItem = {
			id: `item-${itemTables.tables.items.rows.length}`,
			itemId: item.id,
			iconImageId: InsertImage(null, item.icon.name, item.icon.path, item.icon.url),
			type: item.type,
			cap: item.cap,
			inactive: item.inactive
		};

		parseItemNames(parsedItem.id, item);
		parseItemDescriptions(parsedItem.id, item);
		parseItemUses(parsedItem.id, item);
		parseItemHowToGet(parsedItem.id, item);

		insertToTable(itemTables.tables.items, parsedItem.id, parsedItem);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.items}/items.json`, JSON.stringify(itemTables, null, 2));
}
