import type { TItem, TItemDescription, TItemHowToGet, TItemName, TItemUse } from "../../../types/dataParser/items/items.js";
import type { TTable, TTablesContainer } from "../tableTypes.js";

export type ItemTableType = TTablesContainer & {
    tables: {
        items: TTable<TItem>;
        itemNames: TTable<TItemName>;
        itemDescriptions: TTable<TItemDescription>;
        itemUses: TTable<TItemUse>;
        itemHowToGets: TTable<TItemHowToGet>;
    };
};

export const itemTables: ItemTableType = {
    sectionName: "items",
    tables: {
        items: { rows: [], index: new Map(), sqlTableName: "items", order: 0 },
        itemNames: { rows: [], index: new Map(), sqlTableName: "item_names", order: 1 },
        itemDescriptions: { rows: [], index: new Map(), sqlTableName: "item_descriptions", order: 1 },
        itemUses: { rows: [], index: new Map(), sqlTableName: "item_uses", order: 1 },
        itemHowToGets: { rows: [], index: new Map(), sqlTableName: "item_how_to_gets", order: 1 }
    }
};

