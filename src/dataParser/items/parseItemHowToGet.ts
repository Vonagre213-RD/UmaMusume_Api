import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "./itemsTables.js";

export function parseItemHowToGet(item: Item): void {
    if (!item.howToGet) return;

    for (const method of item.howToGet) {
        const row = {
            id: `item_how_to_get-${itemTables.itemHowToGets.rows.length}`,
            itemTableId: `item-${item.id}`,
            method
        };

        insertToTable(itemTables.itemHowToGets, row.id, row);
    }
}
