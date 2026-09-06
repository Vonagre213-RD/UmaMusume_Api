import type { TTable } from "../character/mainPage/tables.js";
import type {
	TItem,
	TItemName,
	TItemUse,
	TItemHowToGet,
} from "../../types/dataParser/items/items.js";

export type ItemTableType = {
	items: TTable<TItem>;
	itemNames: TTable<TItemName>;
	itemUses: TTable<TItemUse>;
	itemHowToGets: TTable<TItemHowToGet>;
};

export const itemTables: ItemTableType = {
	items: { rows: [], index: new Map(), sqlTableName: "items" },
	itemNames: { rows: [], index: new Map(), sqlTableName: "item_names" },
	itemUses: { rows: [], index: new Map(), sqlTableName: "item_uses" },
	itemHowToGets: { rows: [], index: new Map(), sqlTableName: "item_how_to_gets" },
};
