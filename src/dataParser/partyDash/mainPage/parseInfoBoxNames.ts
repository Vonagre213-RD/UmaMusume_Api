import type { TPartyDashInfoBoxNames } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { InfoboxNames } from "../../../types/models/party_dash/main_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "./mainPageTables.js";

export function parsePartyDashInfoBoxNames(names: InfoboxNames): string {
    const parsedNames: TPartyDashInfoBoxNames = {
        id: `party_dash_infobox_names-${partyDashMainPageTables.partyDashInfoBoxNames.rows.length}`,
        english: names.english,
        kanji: names.kanji,
        romaji: names.romaji,
        chinese_traditional: names.chinese_traditional
    };

    insertToTable(partyDashMainPageTables.partyDashInfoBoxNames, parsedNames.id, parsedNames);
    return parsedNames.id;
}