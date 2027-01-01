import type { BlazingBaskets } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseBlazingBaskets(event: BlazingBaskets, mainEventsId: string): void {
	const gamemodeId = `baskets-${gamemodesTables.tables.baskets.rows.length}`;
	const base = parseMainEventBasicEsqueleton(event, gamemodeId);

	const row = {
		id: gamemodeId,
		mainEventsId,
		...base
	};

	const basketsId = insertToTable(gamemodesTables.tables.baskets, row.id, row);

	for (const fieldEffect of event.fieldEffects) {
		const fieldEffectRow = {
			id: `basket_field_effect-${gamemodesTables.tables.basketFieldEffects.rows.length}`,
			blazingBasketsId: basketsId,
			name: fieldEffect.name,
			effect: fieldEffect.effect
		};

		insertToTable(gamemodesTables.tables.basketFieldEffects, fieldEffectRow.id, fieldEffectRow);
	}

	for (const ballType of event.ballTypes) {
		const ballTypeRow = {
			id: `basket_ball_type-${gamemodesTables.tables.basketBallTypes.rows.length}`,
			blazingBasketsId: basketsId,
			textureImageId: InsertImage(null, ballType.texture.name, ballType.texture.path, ballType.texture.url),
			ballType: ballType.ballType,
			effect: ballType.effect
		};

		insertToTable(gamemodesTables.tables.basketBallTypes, ballTypeRow.id, ballTypeRow);
	}

	for (const stat of event.stats) {
		const statRow = {
			id: `basket_stat-${gamemodesTables.tables.basketStats.rows.length}`,
			blazingBasketsId: basketsId,
			stat: stat.stat,
			effect: stat.effect
		};

		insertToTable(gamemodesTables.tables.basketStats, statRow.id, statRow);
	}
}
