import type { TPartyDashInfoBox } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "./mainPageTables.js";
import { parsePartyDashInfoBoxNames } from "./parseInfoBoxNames.js";
import { parsePartyDashGameInformation } from "./parseGameInformation.js";
import { parsePartyDashInfoBoxImages } from "./parseInfoBoxImages.js";

export function parsePartyDashMainPageInfoBox(partyDashMainPage: PartyDashMainPage): string {
    const infobox = partyDashMainPage.infobox;

    if (!infobox) {
        return "";
    }

    const namesId = parsePartyDashInfoBoxNames(infobox.names);
    const gameInformationId = parsePartyDashGameInformation(infobox.gameInformation);

    const parsedInfoBox: TPartyDashInfoBox = {
        id: `party_dash_infobox-${partyDashMainPageTables.partyDashInfoBoxes.rows.length}`,
        mainPageId: `party_dash_main_page-${partyDashMainPageTables.mainPages.rows.length}`,
        title: infobox.title,
        namesId,
        gameInformationId
    };

    parsePartyDashInfoBoxImages(infobox.imageEntries, parsedInfoBox.id);

    insertToTable(partyDashMainPageTables.partyDashInfoBoxes, parsedInfoBox.id, parsedInfoBox);
    return parsedInfoBox.id;
}
