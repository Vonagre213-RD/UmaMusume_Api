import * as fs from "node:fs";
// import type { TItem } from "../../types/dataParser/items/items.js";
import type { Item } from "../../types/items/item.js";
import { PATHS } from "../../variables/globals.js";
// import InsertImage from "../helpers/insertImage.js";
// import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "./itemsTables.js";
// import { parseItemHowToGet } from "./parseItemHowToGet.js";
// import { parseItemNames } from "./parseItemNames.js";
// import { parseItemUses } from "./parseItemUses.js";

export function parseItems(): void {
	const items: Item[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.items}/items.json`, "utf-8"));

	for (const item of items) {
		/* const parsedItem: TItem = {
			id: `item-${item.id}`,
			iconImageId: InsertImage(null, item.icon.name, item.icon.path, item.icon.url),
			description: item.namingInformation.enGlDescription ?? item.namingInformation.enDescription,
			cap: item.cap ?? 0
		};

		parseItemNames(item);
		parseItemUses(item);
		parseItemHowToGet(item);

		insertToTable(itemTables.tables.items, parsedItem.id, parsedItem); */
	}

	fs.writeFileSync(`${PATHS.parsedPaths.items}/items.json`, JSON.stringify(itemTables, null, 2));
}
