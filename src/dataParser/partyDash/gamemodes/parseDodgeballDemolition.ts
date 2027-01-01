import type { DodgeballDemolition } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseDodgeballDemolition(event: DodgeballDemolition, mainEventsId: string): void {
	const gamemodeId = `dodgeball-${gamemodesTables.tables.dodgeball.rows.length}`;
	const base = parseMainEventBasicEsqueleton(event, gamemodeId);

	const row = {
		id: gamemodeId,
		mainEventsId,
		...base
	};

	const dodgeballId = insertToTable(gamemodesTables.tables.dodgeball, row.id, row);

	for (const ballType of event.ballTypes) {
		const ballTypeRow = {
			id: `dodgeball_ball_type-${gamemodesTables.tables.dodgeballBallTypes.rows.length}`,
			dodgeballDemolitionId: dodgeballId,
			textureImageId: InsertImage(null, ballType.texture.name, ballType.texture.path, ballType.texture.url),
			ballType: ballType.ballType,
			effect: ballType.effect
		};

		insertToTable(gamemodesTables.tables.dodgeballBallTypes, ballTypeRow.id, ballTypeRow);
	}

	for (const stat of event.stats) {
		const statRow = {
			id: `dodgeball_stat-${gamemodesTables.tables.dodgeballStats.rows.length}`,
			dodgeballDemolitionId: dodgeballId,
			stat: stat.stat,
			effect: stat.effect
		};

		insertToTable(gamemodesTables.tables.dodgeballStats, statRow.id, statRow);
	}
}
