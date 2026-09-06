import * as fs from "fs";
import { PATHS } from "../../variables/globals.js";
import type { Epithet } from "../../types/epithets/epithet.js";
import { epithetTables } from "./epithetTables.js";
import type { TEpithet } from "../../types/dataParser/epithets/epithets.js";
import InsertImage from "../helpers/insertImage.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { parseEpithetNames } from "./parseEpithetNames.js";
import { parseEpithetConditions } from "./parseEpithetConditions.js";

export function parseEpithets(): void {
    const epithets: Epithet[] = JSON.parse(fs.readFileSync(`${PATHS.webScrapper.epithets}/epithets.json`, "utf-8"));

    for (const epithet of epithets) {
        const parsedEpithet: TEpithet = {
            id: `epithet-${epithetTables.epithets.rows.length}`,
            iconImageId: InsertImage(null, epithet.icon.name, epithet.icon.path, epithet.icon.url),
            rank: epithet.rank,
        };

        parseEpithetNames(epithet);
        parseEpithetConditions(epithet);

        insertToTable(epithetTables.epithets, parsedEpithet.id, parsedEpithet);
    }

    fs.writeFileSync(`${PATHS.parsedPaths.epithets}/epithets.json`, JSON.stringify(epithetTables, null, 2));
}
