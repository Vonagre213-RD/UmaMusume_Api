import type { SlapdashGrandPrixGameplaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";

export function parseScoringSystem(entries: SlapdashGrandPrixGameplaySection["scoringSystem"], gameplayId: string): void {
	for (const entry of entries) {
		const row = {
			id: `scoring_system-${gamemodesTables.tables.scoringSystems.rows.length}`,
			gameplayId,
			placing: entry.placing,
			pointsGained: entry.pointsGained
		};

		insertToTable(gamemodesTables.tables.scoringSystems, row.id, row);
	}
}
