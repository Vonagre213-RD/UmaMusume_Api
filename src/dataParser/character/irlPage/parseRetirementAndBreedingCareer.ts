import type { TRetirementAndBreedingCareer } from "../../../types/dataParser/character/irlPage/retirementAndBreedingCareer.js";
import { irlPageTables } from "./irlPageTables.js";
import { insertToTable } from "../../helpers/insertToTable.js";

export function parseRetirementAndBreedingCareer(list: string[]): void {
    for (const content of list) {
        const row: TRetirementAndBreedingCareer = {
            id: `retirement_and_breeding_career-${irlPageTables.retirementAndBreedingCareers.rows.length}`,
            irlPageId: `irl_page-${irlPageTables.irlPages.rows.length}`,
            content
        };

        insertToTable(irlPageTables.retirementAndBreedingCareers, row.id, row);
    }
}
