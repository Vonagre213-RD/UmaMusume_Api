import type { TTable } from "../character/mainPage/tables.js";
import type {
	TEpithet,
	TEpithetName,
	TEpithetCondition,
} from "../../types/dataParser/epithets/epithets.js";

export type EpithetTableType = {
	epithets: TTable<TEpithet>;
	epithetNames: TTable<TEpithetName>;
	epithetConditions: TTable<TEpithetCondition>;
};

export const epithetTables: EpithetTableType = {
	epithets: { rows: [], index: new Map(), sqlTableName: "epithets" },
	epithetNames: { rows: [], index: new Map(), sqlTableName: "epithet_names" },
	epithetConditions: { rows: [], index: new Map(), sqlTableName: "epithet_conditions" },
};
