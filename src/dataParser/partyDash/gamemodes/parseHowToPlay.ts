import type { HowToPlaySection } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";

export function parseHowToPlay(
	howToPlay: HowToPlaySection,
): string {
	const row = {
		id: `how_to_play-${gamemodesTables.howToPlays.rows.length}`,
		description: howToPlay.description,
	};

	const howToPlayId = insertToTable(
		gamemodesTables.howToPlays,
		row.id,
		row,
	);

	for (const instruction of howToPlay.instructions) {
		const instructionRow = {
			id: `instruction-${gamemodesTables.instructions.rows.length}`,
			howToPlayId,
			title: instruction.title,
			description: instruction.description,
		};

		insertToTable(gamemodesTables.instructions, instructionRow.id, instructionRow);
	}

	return howToPlayId;
}
