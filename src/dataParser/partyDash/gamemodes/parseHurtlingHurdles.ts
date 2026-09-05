import type { HurtlingHurdles } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseHurtlingHurdles(
	event: HurtlingHurdles,
	mainEventsId: string,
): void {
	const base = parseMainEventBasicEsqueleton(event);

	const row = {
		id: `hurdles-${gamemodesTables.hurdles.rows.length}`,
		mainEventsId,
		...base,
	};

	const hurdlesId = insertToTable(
		gamemodesTables.hurdles,
		row.id,
		row,
	);

	for (const item of event.items) {
		const itemRow = {
			id: `hurdle_item-${gamemodesTables.hurdleItems.rows.length}`,
			hurtlingHurdlesId: hurdlesId,
			iconImageId: InsertImage(
				null,
				item.icon.name,
				item.icon.path,
				item.icon.url,
			),
			itemName: item.itemName,
			effect: item.effect,
		};

		insertToTable(gamemodesTables.hurdleItems, itemRow.id, itemRow);
	}

	for (const stat of event.hurtlingHurdlesStats) {
		const statRow = {
			id: `hurdle_stat-${gamemodesTables.hurdleStats.rows.length}`,
			hurtlingHurdlesId: hurdlesId,
			stat: stat.stat,
			effect: stat.effect,
		};

		insertToTable(gamemodesTables.hurdleStats, statRow.id, statRow);
	}
}
