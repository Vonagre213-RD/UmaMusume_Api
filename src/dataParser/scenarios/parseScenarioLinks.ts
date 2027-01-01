import type { Scenario } from "../../types/scenarios/scenario.js";
import { charactersIdReference } from "../dataIndexing/dataIndexing.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { scenarioTables } from "../../variables/dataParserTables/scenarios/scenarioTables.js";

export function parseScenarioLinks(scenario: Scenario): void {
	for (const link of scenario.scenarioLinks) {
		const characterId = charactersIdReference.get(link);

		if (!characterId) continue;

		const row = {
			id: `scenario_link-${scenarioTables.tables.scenarioLinks.rows.length}`,
			scenarioId: `scenario-${scenarioTables.tables.scenarios.rows.length}`,
			link: characterId
		};

		insertToTable(scenarioTables.tables.scenarioLinks, row.id, row);
	}
}
