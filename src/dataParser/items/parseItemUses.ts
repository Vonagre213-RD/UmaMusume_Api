import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "./itemsTables.js";

export function parseItemUses(item: Item): void {
    if (!item.uses) return;

    for (const use of item.uses) {
        const row = {
            id: `item_use-${itemTables.itemUses.rows.length}`,
            itemTableId: `item-${item.id}`,
            use
        };

        insertToTable(itemTables.itemUses, row.id, row);
    }
}
