import type { SlapdashGrandPrixGameplaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";

export function parseIndividualAwards(
	entries: SlapdashGrandPrixGameplaySection["individualAwards"],
	gameplayId: string,
): void {
	for (const entry of entries) {
		const row = {
			id: `individual_award-${gamemodesTables.individualAwards.rows.length}`,
			gameplayId,
			award: entry.award,
			pointsGained: entry.pointsGained,
		};

		insertToTable(gamemodesTables.individualAwards, row.id, row);
	}
}
