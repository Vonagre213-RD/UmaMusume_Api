import * as fs from "node:fs";
import type { TSupport } from "../../types/dataParser/supports/support.js";
import type { Support } from "../../types/supports/support.js";
import { PATHS } from "../../variables/globals.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSupportEffects } from "./parseSupportEffects.js";
import { parseSupportEvents } from "./parseSupportEvents.js";
import { parseSupportNames } from "./parseSupportNames.js";
import { parseSupportPortrait } from "./parseSupportPortrait.js";
import { parseSupportReleaseDates } from "./parseSupportReleaseDates.js";
import { parseSupportSkills } from "./parseSupportSkills.js";
import { parseSupportStats } from "./parseSupportStats.js";
import { parseSupportTitles } from "./parseSupportTitles.js";
import { supportTables } from "../../variables/dataParserTables/supports/supportTables.js";
import InsertImage from "../helpers/insertImage.js";

export function parseSupports(): void {
	const filePath = `${PATHS.webScrapper.supports}/supports.json`;
	if (!fs.existsSync(filePath)) return;

	const supports: Support[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));

	supports.sort((a, b) => (a.names.jp > b.names.jp ? 1 : -1));
	for (const support of supports) {
		const id = `support-${supportTables.tables.supports.rows.length}`;
		const parsedSupport: TSupport = {
			id: id,
			supportId: support.supportId,
			charId: support.charId,
			tid: support.tid,
			portraitImageId: parseSupportPortrait(id, support.portrait),
			fullPortraitImageId: InsertImage(null, support.fullPortrait.name, support.fullPortrait.path, support.fullPortrait.url),
			rarity: support.rarity,
			type: support.type,
			obtainedMethod: support.obtainedMethod,
			uniqueDescription: support.uniqueDescription,
			uniqueLevel: support.unique ? support.unique.level : null,
			uniqueEffects: support.unique ? JSON.stringify(support.unique.effects) : null,
			rareStuff: JSON.stringify(support.rareStuff),
			character: support.character,
			cardIdentificator: support.cardIdentificator
		};

		parseSupportNames(id, support);
		parseSupportTitles(id, support);
		parseSupportReleaseDates(id, support);
		parseSupportSkills(support);
		parseSupportStats(support);
		parseSupportEffects(support);
		parseSupportEvents(support);

		insertToTable(supportTables.tables.supports, parsedSupport.id, parsedSupport);
	}

	fs.writeFileSync(`${PATHS.parsedPaths.supports}/supports.json`, JSON.stringify(supportTables, null, 2));
}
