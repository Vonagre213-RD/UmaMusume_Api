import type { TMainPage } from "../../../types/dataParser/partyDash/mainPage/mainPage.js";
import type { PartyDashMainPage } from "../../../types/models/party_dash/main_page.js";
import InsertImage from "../../helpers/insertImage.js";
import { insertToTable } from "../../helpers/insertToTable.js";
import { partyDashMainPageTables } from "./mainPageTables.js";
import { parsePartyDashMainPageInfoBox } from "./parseInfoBox.js";
import { parsePartyDashMainPageTrivia } from "./parseTrivia.js";

export function parsePartyDashMainPage(partyDashMainPage: PartyDashMainPage): void {
    const image = partyDashMainPage.gamePicture;

    const parsedMainPage: TMainPage = {
        id: `main_page-${partyDashMainPageTables.mainPages.rows.length}`,
        introduction: partyDashMainPage.introduction,
        about: partyDashMainPage.about,
        gamePictureId: InsertImage(null, image.name, image.path, image.url),
        infoboxId: parsePartyDashMainPageInfoBox(partyDashMainPage)
    };

    parsePartyDashMainPageTrivia(partyDashMainPage);

    insertToTable(partyDashMainPageTables.mainPages, parsedMainPage.id, parsedMainPage);
}
