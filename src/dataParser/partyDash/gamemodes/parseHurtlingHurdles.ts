import type { HurtlingHurdles } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseHurtlingHurdles(event: HurtlingHurdles, mainEventsId: string): void {
	const gamemodeId = `hurdles-${gamemodesTables.tables.hurdles.rows.length}`;
	const base = parseMainEventBasicEsqueleton(event, gamemodeId);

	const row = {
		id: gamemodeId,
		mainEventsId,
		...base
	};

	const hurdlesId = insertToTable(gamemodesTables.tables.hurdles, row.id, row);

	for (const item of event.items) {
		const itemRow = {
			id: `hurdle_item-${gamemodesTables.tables.hurdleItems.rows.length}`,
			hurtlingHurdlesId: hurdlesId,
			iconImageId: InsertImage(null, item.icon.name, item.icon.path, item.icon.url),
			itemName: item.itemName,
			effect: item.effect
		};

		insertToTable(gamemodesTables.tables.hurdleItems, itemRow.id, itemRow);
	}

	for (const stat of event.hurtlingHurdlesStats) {
		const statRow = {
			id: `hurdle_stat-${gamemodesTables.tables.hurdleStats.rows.length}`,
			hurtlingHurdlesId: hurdlesId,
			stat: stat.stat,
			effect: stat.effect
		};

		insertToTable(gamemodesTables.tables.hurdleStats, statRow.id, statRow);
	}
}
