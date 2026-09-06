import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import type { Item } from "../../types/items/item.js";
import { itemTables } from "./itemsTables.js";
import type { TItem } from "../../types/dataParser/items/items.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseItemUses } from "./parseItemUses.js";
import { parseItemHowToGet } from "./parseItemHowToGet.js";
import { parseItemNames } from "./parseItemNames.js";

export function parseItems(): void {
    const items: Item[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.items}/items.json`, "utf-8"));

    for (const item of items) {
        const parsedItem: TItem = {
            id: `item-${item.id}`,
            iconImageId: InsertImage(null, item.icon.name, item.icon.path, item.icon.url),
            description: item.description,
            cap: item.cap
        };

        parseItemNames(item);
        parseItemUses(item);
        parseItemHowToGet(item);

        insertToTable(itemTables.items, parsedItem.id, parsedItem);
    }

    fs.writeFileSync(`${PATHS.parsedPaths.items}/items.json`, JSON.stringify(itemTables, null, 2));
}
