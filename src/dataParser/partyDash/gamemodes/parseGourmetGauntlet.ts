import type { GourmetGauntlet } from "../../../types/models/party_dash/gamemodes.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "./gamemodesTables.js";
import { parseMainEventBasicEsqueleton } from "./parseMainEventBasicEsqueleton.js";

export function parseGourmetGauntlet(
	event: GourmetGauntlet,
	mainEventsId: string,
): void {
	const base = parseMainEventBasicEsqueleton(event);

	const row = {
		id: `gauntlet-${gamemodesTables.gauntlet.rows.length}`,
		mainEventsId,
		...base,
	};

	const gauntletId = insertToTable(
		gamemodesTables.gauntlet,
		row.id,
		row,
	);

	for (const dish of event.specialDishes) {
		const dishRow = {
			id: `gauntlet_special_dish-${gamemodesTables.gauntletSpecialDishes.rows.length}`,
			gourmetGauntletId: gauntletId,
			iconImageId: InsertImage(
				null,
				dish.icon.name,
				dish.icon.path,
				dish.icon.url,
			),
			name: dish.name,
			effect: dish.effect,
		};

		insertToTable(gamemodesTables.gauntletSpecialDishes, dishRow.id, dishRow);
	}

	for (const statsSection of event.stats) {
		const statsSectionRow = {
			id: `gauntlet_stats_section-${gamemodesTables.gauntletStatsSections.rows.length}`,
			gourmetGauntletId: gauntletId,
			title: statsSection.title,
		};

		const statsSectionId = insertToTable(
			gamemodesTables.gauntletStatsSections,
			statsSectionRow.id,
			statsSectionRow,
		);

		for (const stat of statsSection.list) {
			const statRow = {
				id: `gauntlet_stat-${gamemodesTables.gauntletStats.rows.length}`,
				statsSectionId,
				stat: stat.stat,
				effect: stat.effect,
			};

			insertToTable(gamemodesTables.gauntletStats, statRow.id, statRow);
		}
	}
}
