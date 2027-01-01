import type { SlapdashGrandPrixGameplaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";

export function parseIndividualAwards(entries: SlapdashGrandPrixGameplaySection["individualAwards"], gameplayId: string): void {
	for (const entry of entries) {
		const row = {
			id: `individual_award-${gamemodesTables.tables.individualAwards.rows.length}`,
			gameplayId,
			award: entry.award,
			pointsGained: entry.pointsGained
		};

		insertToTable(gamemodesTables.tables.individualAwards, row.id, row);
	}
}
