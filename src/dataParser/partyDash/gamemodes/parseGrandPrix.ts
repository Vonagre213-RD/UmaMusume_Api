import type { TSlapdashGrandPrix, TSlapdashGrandPrixStoryLine } from "../../../types/dataParser/partyDash/gamemodes/gamemodes.js";
import type { SlapdashGrandPrix } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseGameplay } from "./parseGameplay.js";
import { parseMainEvents } from "./parseMainEvents.js";

export function parseGrandPrix(grandPrix: SlapdashGrandPrix, partyDashId: string): string {
	const portraitImageId = InsertImage(null, "GrandPrixPortrait", grandPrix.portrait.path, grandPrix.portrait.url);
	const grandPrixId = `grand_prix-${gamemodesTables.tables.grandPrixes.rows.length}`;

	for (const content of grandPrix.story) {
		const storyLineRow: TSlapdashGrandPrixStoryLine = {
			id: `grand_prix_story_line-${gamemodesTables.tables.grandPrixStoryLines.rows.length}`,
			slapdashGrandPrixId: grandPrixId,
			content
		};
		insertToTable(gamemodesTables.tables.grandPrixStoryLines, storyLineRow.id, storyLineRow);
	}

	const row: TSlapdashGrandPrix = {
		id: grandPrixId,
		partyDashId,
		introduction: grandPrix.introduction,
		portraitImageId: portraitImageId,
		gameplayId: parseGameplay(grandPrix.gameplay),
		mainEventsId: parseMainEvents(grandPrix.mainEvents)
	};

	return insertToTable(gamemodesTables.tables.grandPrixes, row.id, row);
}
