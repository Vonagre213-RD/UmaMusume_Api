import type { DodgeballDemolition } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseDodgeballDemolition(
	event: DodgeballDemolition,
	mainEventsId: string,
): void {
	const base = parseMainEventBasicEsqueleton(event);

	const row = {
		id: `dodgeball-${gamemodesTables.dodgeball.rows.length}`,
		mainEventsId,
		...base,
	};

	const dodgeballId = insertToTable(
		gamemodesTables.dodgeball,
		row.id,
		row,
	);

	for (const ballType of event.BallTypes) {
		const ballTypeRow = {
			id: `dodgeball_ball_type-${gamemodesTables.dodgeballBallTypes.rows.length}`,
			dodgeballDemolitionId: dodgeballId,
			textureImageId: InsertImage(
				null,
				ballType.texture.name,
				ballType.texture.path,
				ballType.texture.url,
			),
			ballType: ballType.BallType,
			effect: ballType.Effect,
		};

		insertToTable(gamemodesTables.dodgeballBallTypes, ballTypeRow.id, ballTypeRow);
	}

	for (const stat of event.stats) {
		const statRow = {
			id: `dodgeball_stat-${gamemodesTables.dodgeballStats.rows.length}`,
			dodgeballDemolitionId: dodgeballId,
			stat: stat.stat,
			effect: stat.effect,
		};

		insertToTable(gamemodesTables.dodgeballStats, statRow.id, statRow);
	}
}
