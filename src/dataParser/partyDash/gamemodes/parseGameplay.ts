import type { SlapdashGrandPrixGameplaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseIndividualAwards } from "./parseIndividualAwards.js";
import { parseScoringSystem } from "./parseScoringSystem.js";
import { parseSuccessionOrder } from "./parseSuccessionOrder.js";

export function parseGameplay(gameplay: SlapdashGrandPrixGameplaySection): string {
	const row = {
		id: `gameplay-${gamemodesTables.tables.gameplays.rows.length}`,
		description: gameplay.description,
		shufflingModes: gameplay.shufflingModes,
		endingRewards: gameplay.endingRewards
	};

	const gameplayId = insertToTable(gamemodesTables.tables.gameplays, row.id, row);

	parseSuccessionOrder(gameplay.succesionOrder, gameplayId);
	parseScoringSystem(gameplay.scoringSystem, gameplayId);
	parseIndividualAwards(gameplay.individualAwards, gameplayId);

	return gameplayId;
}
