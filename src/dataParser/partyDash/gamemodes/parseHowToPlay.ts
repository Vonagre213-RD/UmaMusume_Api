import type { HowToPlaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";

export function parseHowToPlay(howToPlay: HowToPlaySection): string {
	const row = {
		id: `how_to_play-${gamemodesTables.tables.howToPlays.rows.length}`,
		description: howToPlay.description
	};

	const howToPlayId = insertToTable(gamemodesTables.tables.howToPlays, row.id, row);

	for (const instruction of howToPlay.instructions) {
		const instructionRow = {
			id: `instruction-${gamemodesTables.tables.instructions.rows.length}`,
			howToPlayId,
			title: instruction.title,
			description: instruction.description
		};

		insertToTable(gamemodesTables.tables.instructions, instructionRow.id, instructionRow);
	}

	return howToPlayId;
}
