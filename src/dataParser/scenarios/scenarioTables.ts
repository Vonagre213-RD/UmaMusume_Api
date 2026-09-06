import type { TTable } from "../character/mainPage/tables.js";
import type {
	TScenario,
	TScenarioStatsCap,
	TScenarioLink,
} from "../../types/dataParser/scenarios/scenarios.js";

export type ScenarioTableType = {
	scenarios: TTable<TScenario>;
	scenarioStatsCaps: TTable<TScenarioStatsCap>;
	scenarioLinks: TTable<TScenarioLink>;
};

export const scenarioTables: ScenarioTableType = {
	scenarios: { rows: [], index: new Map(), sqlTableName: "scenarios" },
	scenarioStatsCaps: { rows: [], index: new Map(), sqlTableName: "scenario_stats_caps" },
	scenarioLinks: { rows: [], index: new Map(), sqlTableName: "scenario_links" },
};
