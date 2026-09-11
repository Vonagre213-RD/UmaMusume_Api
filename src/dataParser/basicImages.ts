import type { TBasicImage } from "../types/dataParser/basicImage.js";
import type { TTable, TTablesContainer } from "./character/mainPage/tables.js";

export type BasicImagesContainer = TTablesContainer & {
	tables: {
		basicImages: TTable<TBasicImage>;
	};
};

export const basicImagesTable: BasicImagesContainer = {
	sectionName: "basicImages",
	tables: {
		basicImages: { rows: [], index: new Map(), sqlTableName: "basic_images", order: 0 }
	}
};
