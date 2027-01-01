import type { ApiBasicImage } from "./basicImage.js";

export type ApiItem = {
	id: string;
	itemId: number;
	type: number;
	cap: number;
	inactive: boolean;
	iconImage: ApiBasicImage;
	names: ApiItemName | null;
	descriptions: ApiItemDescription | null;
	uses: ApiItemUse[];
	howToGets: ApiItemHowToGet[];
};

export type ApiItemName = {
	id: string;
	en: string;
	enGl: string | null;
	jp: string;
	ko: string | null;
	tw: string | null;
	itemTable: ApiItem;
};

export type ApiItemDescription = {
	id: string;
	en: string;
	enGl: string | null;
	jp: string | null;
	ko: string | null;
	tw: string | null;
	itemTable: ApiItem;
};

export type ApiItemUse = {
	id: string;
	use: string;
	itemTable: ApiItem;
};

export type ApiItemHowToGet = {
	id: string;
	method: string;
	itemTable: ApiItem;
};
