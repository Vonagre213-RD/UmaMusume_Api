import type { BlazingBaskets } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseBlazingBaskets(
	event: BlazingBaskets,
	mainEventsId: string,
): void {
	const base = parseMainEventBasicEsqueleton(event);

	const row = {
		id: `baskets-${gamemodesTables.baskets.rows.length}`,
		mainEventsId,
		...base,
	};

	const basketsId = insertToTable(
		gamemodesTables.baskets,
		row.id,
		row,
	);

	for (const fieldEffect of event.fieldEffects) {
		const fieldEffectRow = {
			id: `basket_field_effect-${gamemodesTables.basketFieldEffects.rows.length}`,
			blazingBasketsId: basketsId,
			name: fieldEffect.name,
			effect: fieldEffect.effect,
		};

		insertToTable(gamemodesTables.basketFieldEffects, fieldEffectRow.id, fieldEffectRow);
	}

	for (const ballType of event.BallTypes) {
		const ballTypeRow = {
			id: `basket_ball_type-${gamemodesTables.basketBallTypes.rows.length}`,
			blazingBasketsId: basketsId,
			textureImageId: InsertImage(
				null,
				ballType.texture.name,
				ballType.texture.path,
				ballType.texture.url,
			),
			ballType: ballType.BallType,
			effect: ballType.Effect,
		};

		insertToTable(gamemodesTables.basketBallTypes, ballTypeRow.id, ballTypeRow);
	}

	for (const stat of event.stats) {
		const statRow = {
			id: `basket_stat-${gamemodesTables.basketStats.rows.length}`,
			blazingBasketsId: basketsId,
			stat: stat.stat,
			effect: stat.effect,
		};

		insertToTable(gamemodesTables.basketStats, statRow.id, statRow);
	}
}
