import type { TScenario, TScenarioLink, TScenarioStatsCap } from "../../types/dataParser/scenarios/scenarios.js";
import type { TTable, TTablesContainer } from "../character/mainPage/tables.js";

export type ScenarioTableType = TTablesContainer & {
	tables: {
		scenarios: TTable<TScenario>;
		scenarioStatsCaps: TTable<TScenarioStatsCap>;
		scenarioLinks: TTable<TScenarioLink>;
	};
};

export const scenarioTables: ScenarioTableType = {
	sectionName: "scenarios",
	tables: {
		scenarios: { rows: [], index: new Map(), sqlTableName: "scenarios", order: 0 },
		scenarioStatsCaps: { rows: [], index: new Map(), sqlTableName: "scenario_stats_caps", order: 1 },
		scenarioLinks: { rows: [], index: new Map(), sqlTableName: "scenario_links", order: 1 }
	}
};
