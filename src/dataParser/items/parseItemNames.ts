import type { Item } from "../../types/items/item.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { itemTables } from "./itemsTables.js";

export function parseItemNames(item: Item): void {
    const row = {
        id: `item_name-${itemTables.itemNames.rows.length}`,
        itemTableId: `item-${item.id}`,
        en: item.names.en,
        jp: item.names.jp
    };

    insertToTable(itemTables.itemNames, row.id, row);
}
