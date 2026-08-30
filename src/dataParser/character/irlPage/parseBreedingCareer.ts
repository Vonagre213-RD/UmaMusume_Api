import type { TBreedingCareer } from "../../../types/dataParser/character/irlPage/breedingCareer.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseBreedingCareer(list: string[]): void {
    for (const content of list) {
        const row: TBreedingCareer = {
            id: `breeding_career-${irlPageTables.breedingCareers.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.breedingCareers, row.id, row);
    }
}
