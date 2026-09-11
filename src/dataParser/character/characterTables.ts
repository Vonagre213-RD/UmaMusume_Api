import type { TCharacter } from "../../types/dataParser/character/character.js";
import type { TTable, TTablesContainer } from "./mainPage/tables.js";

export interface ICharacterTables extends TTablesContainer {
	tables: {
		characters: TTable<TCharacter>;
	};
}

export const characterTables: ICharacterTables = {
	sectionName: "characters",
	tables: {
		characters: { rows: [], index: new Map(), sqlTableName: "characters", order: 0 }
	}
};
