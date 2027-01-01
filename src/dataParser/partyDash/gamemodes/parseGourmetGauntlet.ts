import type { GourmetGauntlet } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseGourmetGauntlet(event: GourmetGauntlet, mainEventsId: string): void {
	const gamemodeId = `gauntlet-${gamemodesTables.tables.gauntlet.rows.length}`;
	const base = parseMainEventBasicEsqueleton(event, gamemodeId);

	const row = {
		id: gamemodeId,
		mainEventsId,
		...base
	};

	const gauntletId = insertToTable(gamemodesTables.tables.gauntlet, row.id, row);

	for (const dish of event.specialDishes) {
		const dishRow = {
			id: `gauntlet_special_dish-${gamemodesTables.tables.gauntletSpecialDishes.rows.length}`,
			gourmetGauntletId: gauntletId,
			iconImageId: InsertImage(null, dish.icon.name, dish.icon.path, dish.icon.url),
			name: dish.name,
			effect: dish.effect
		};

		insertToTable(gamemodesTables.tables.gauntletSpecialDishes, dishRow.id, dishRow);
	}

	for (const statsSection of event.stats) {
		const statsSectionRow = {
			id: `gauntlet_stats_section-${gamemodesTables.tables.gauntletStatsSections.rows.length}`,
			gourmetGauntletId: gauntletId,
			title: statsSection.title
		};

		const statsSectionId = insertToTable(gamemodesTables.tables.gauntletStatsSections, statsSectionRow.id, statsSectionRow);

		for (const stat of statsSection.list) {
			const statRow = {
				id: `gauntlet_stat-${gamemodesTables.tables.gauntletStats.rows.length}`,
				statsSectionId,
				stat: stat.stat,
				effect: stat.effect
			};

			insertToTable(gamemodesTables.tables.gauntletStats, statRow.id, statRow);
		}
	}
}
