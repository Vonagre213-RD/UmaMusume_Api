import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import type { Support } from "../../types/supports/support.js";
import { supportTables } from "./supportTables.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseSupportPortrait } from "./parseSupportPortrait.js";
import { parseSupportNames } from "./parseSupportNames.js";
import type { TSupport } from "../../types/dataParser/supports/support.js";
import { parseSupportReleaseDates } from "./parseSupportReleaseDates.js";
import { parseSupportSkills } from "./parseSupportSkills.js";
import { parseSupportStats } from "./parseSupportStats.js";
import { parseSupportEvents } from "./parseSupportEvents.js";
import { parseSupportEffects } from "./parseSupportEffects.js";

export function parseSupports(): void {
    const supports: Support[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.supports}/supports.json`, "utf-8"));

    supports.sort((a, b) => (a.names.jp > b.names.jp ? 1 : -1));
    for (const support of supports) {
        const id = `support-${supportTables.supports.rows.length}`;
        const parsedSupport: TSupport = {
            id: id,
            portraitImageId: parseSupportPortrait(id, support.portrait),
            rarity: support.rarity,
            type: support.type
        };

        parseSupportNames(id, support);
        parseSupportReleaseDates(id, support);
        parseSupportSkills(support);
        parseSupportStats(support);
        parseSupportEffects(support);
        parseSupportEvents(support);

        insertToTable(supportTables.supports, parsedSupport.id, parsedSupport);
    }

    fs.writeFileSync(`${PATHS.parsedPaths.supports}/supports.json`, JSON.stringify(supportTables, null, 2));
}
