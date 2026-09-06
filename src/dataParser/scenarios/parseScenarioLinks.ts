import type { Scenario } from "../../types/scenarios/scenario.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { scenarioTables } from "./scenarioTables.js";
import { charactersIdReference } from "../dataIndexing/dataIndexing.js";

export function parseScenarioLinks(scenario: Scenario): void {
    for (const link of scenario.scenarioLinks) {
        const characterId = charactersIdReference.get(link);

        if (!characterId) continue;

        const row = {
            id: `scenario_link-${scenarioTables.scenarioLinks.rows.length}`,
            scenarioId: `scenario-${scenarioTables.scenarios.rows.length}`,
            link: characterId
        };

        insertToTable(scenarioTables.scenarioLinks, row.id, row);
    }
}
