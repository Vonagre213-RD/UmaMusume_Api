import * as fs from "node:fs";
import type { TScenario } from "../../types/dataParser/scenarios/scenarios.js";
import type { Scenario } from "../../types/scenarios/scenario.js";
import { PATHS } from "../../variables/globals.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseScenarioLinks } from "./parseScenarioLinks.js";
import { parseScenarioStatsCap } from "./parseScenarioStatsCap.js";
import { scenarioTables } from "../../variables/dataParserTables/scenarios/scenarioTables.js";

export function parseScenarios(): void {
	const filePath = `${PATHS.webScrapper.scenarios}/scenarios.json`;
	if (!fs.existsSync(filePath)) return;

	const scenarios: Scenario[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

	for (const scenario of scenarios) {
		const statsCapId = parseScenarioStatsCap(scenario);

		const parsedScenario: TScenario = {
			id: `scenario-${scenarioTables.tables.scenarios.rows.length}`,
			name: scenario.name,
			logoImageId: InsertImage(null, scenario.logo.name, scenario.logo.path, scenario.logo.url),
			releaseDate: scenario.releaseDate,
			hasSecretEvents: scenario.hasSecretEvents,
			statsCapId: statsCapId
		};

		parseScenarioLinks(scenario);

		insertToTable(scenarioTables.tables.scenarios, parsedScenario.id, parsedScenario);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.scenarios}/scenarios.json`, JSON.stringify(scenarioTables, null, 2));
}
