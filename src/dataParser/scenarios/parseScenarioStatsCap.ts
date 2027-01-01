import type { Scenario } from "../../types/scenarios/scenario.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { scenarioTables } from "../../variables/dataParserTables/scenarios/scenarioTables.js";

export function parseScenarioStatsCap(scenario: Scenario): string {
	const row = {
		id: `scenario_stats_cap-${scenarioTables.tables.scenarioStatsCaps.rows.length}`,
		scenarioId: `scenario-${scenarioTables.tables.scenarios.rows.length}`,
		speed: scenario.statsCap.speed,
		stamina: scenario.statsCap.stamina,
		power: scenario.statsCap.power,
		guts: scenario.statsCap.guts,
		wit: scenario.statsCap.wit
	};

	return insertToTable(scenarioTables.tables.scenarioStatsCaps, row.id, row);
}
