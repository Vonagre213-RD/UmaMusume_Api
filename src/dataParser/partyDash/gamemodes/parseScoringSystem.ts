import type { SlapdashGrandPrixGameplaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";

export function parseScoringSystem(
	entries: SlapdashGrandPrixGameplaySection["scoringSystem"],
	gameplayId: string,
): void {
	for (const entry of entries) {
		const row = {
			id: `scoring_system-${gamemodesTables.scoringSystems.rows.length}`,
			gameplayId,
			placing: entry.placing,
			pointsGained: entry.pointsGained,
		};

		insertToTable(gamemodesTables.scoringSystems, row.id, row);
	}
}
