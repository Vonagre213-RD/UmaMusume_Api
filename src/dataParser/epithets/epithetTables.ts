import type { TEpithet, TEpithetCondition, TEpithetName } from "../../types/dataParser/epithets/epithets.js";
import type { TTable, TTablesContainer } from "../character/mainPage/tables.js";

export type EpithetTableType = TTablesContainer & {
	tables: {
		epithets: TTable<TEpithet>;
		epithetNames: TTable<TEpithetName>;
		epithetConditions: TTable<TEpithetCondition>;
	};
};

export const epithetTables: EpithetTableType = {
	sectionName: "epithets",
	tables: {
		epithets: { rows: [], index: new Map(), sqlTableName: "epithets", order: 0 },
		epithetNames: { rows: [], index: new Map(), sqlTableName: "epithet_names", order: 1 },
		epithetConditions: { rows: [], index: new Map(), sqlTableName: "epithet_conditions", order: 1 }
	}
};
