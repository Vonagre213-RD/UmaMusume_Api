// one to one (TItemName)
export type TItem = {
	id: string;
	itemId: number;
	iconImageId: string;
	type: number;
	cap: number;
	inactive: boolean;
};

// one to one (TItem)
export type TItemName = {
	id: string;
	itemTableId: string;
	en: string;
	enGl: string | null;
	jp: string;
	ko: string | null;
	tw: string | null;
};

// one to one (TItem)
export type TItemDescription = {
	id: string;
	itemTableId: string;
	en: string;
	enGl: string | null;
	jp: string | null;
	ko: string | null;
	tw: string | null;
};

// many to one (TItem)
export type TItemUse = {
	id: string;
	itemTableId: string;
	use: string;
};

// many to one (TItem)
export type TItemHowToGet = {
	id: string;
	itemTableId: string;
	method: string;
};
