import type { MainEvents } from "../../../types/models/party_dash/gamemodes.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { gamemodesTables } from "../../../variables/dataParserTables/partyDash/gamemodesTables.js";
import { parseBlazingBaskets } from "./parseBlazingBaskets.js";
import { parseDodgeballDemolition } from "./parseDodgeballDemolition.js";
import { parseGourmetGauntlet } from "./parseGourmetGauntlet.js";
import { parseHurtlingHurdles } from "./parseHurtlingHurdles.js";

export function parseMainEvents(mainEvents: MainEvents): string {
	const row = {
		id: `main_events-${gamemodesTables.tables.mainEvents.rows.length}`
	};

	const mainEventsId = insertToTable(gamemodesTables.tables.mainEvents, row.id, row);

	if (mainEvents.hurtlingHurdles) {
		parseHurtlingHurdles(mainEvents.hurtlingHurdles, mainEventsId);
	}

	if (mainEvents.blazingBaskets) {
		parseBlazingBaskets(mainEvents.blazingBaskets, mainEventsId);
	}

	if (mainEvents.gourmetGauntlet) {
		parseGourmetGauntlet(mainEvents.gourmetGauntlet, mainEventsId);
	}

	if (mainEvents.dodgeballDemolition) {
		parseDodgeballDemolition(mainEvents.dodgeballDemolition, mainEventsId);
	}

	return mainEventsId;
}
